// Views, likes and shares for each project, kept in Upstash Redis (connected through the Vercel dashboard).
// GET returns every count. POST {id, kind} records one event; kind is view, like, unlike or share.
// Each visitor is known only by a salted hash of their IP, so a reload or repeat click is not counted twice.
// Each counted view also adds one to its country (Vercel's two-letter x-vercel-ip-country header).
// Only the country code is kept: no IP address, city or identity is stored.
const crypto = require("crypto");
const IDS = new Set(require("./_ids.json"));
const KINDS = { view: "views", like: "likes", unlike: "likes", share: "shares" };
const HOLD = { view: 6 * 3600, share: 3600 };

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(commands) {
  const r = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).map((x) => x.result);
}

const toMap = (flat) => {
  const out = {};
  for (let i = 0; i + 1 < (flat || []).length; i += 2) if (IDS.has(flat[i])) out[flat[i]] = Math.max(0, Number(flat[i + 1]) || 0);
  return out;
};

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1000) throw new Error("too large");
  }
  return JSON.parse(raw || "{}");
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (!url || !token) {
    res.statusCode = 503;
    return res.end(JSON.stringify({ off: true }));
  }
  try {
    if (req.method === "GET") {
      const ids = [...IDS];
      const [v, l, s, ...c] = await redis([["HGETALL", "views"], ["HGETALL", "likes"], ["HGETALL", "shares"], ...ids.map((id) => ["HGETALL", `countries:${id}`])]);
      const countries = {};
      ids.forEach((id, i) => {
        const m = {};
        const flat = c[i] || [];
        for (let j = 0; j + 1 < flat.length; j += 2) if (/^[A-Z]{2}$/.test(flat[j])) m[flat[j]] = Math.max(0, Number(flat[j + 1]) || 0);
        if (Object.keys(m).length) countries[id] = m;
      });
      res.setHeader("Cache-Control", "public, s-maxage=20, stale-while-revalidate=60");
      return res.end(JSON.stringify({ views: toMap(v), likes: toMap(l), shares: toMap(s), countries }));
    }
    if (req.method !== "POST") {
      res.statusCode = 405;
      return res.end(JSON.stringify({ error: "method" }));
    }
    let body;
    try {
      body = await readBody(req);
    } catch {
      body = {};
    }
    const { id, kind } = body || {};
    if (!IDS.has(id) || !Object.hasOwn(KINDS, kind)) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: "bad request" }));
    }
    const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").split(",")[0].trim();
    const who = crypto.createHash("sha256").update(`${token.slice(0, 12)}|${ip}|${req.headers["user-agent"] || ""}`).digest("hex").slice(0, 20);
    const field = KINDS[kind];
    const mark = `seen:${kind === "unlike" ? "like" : kind}:${id}:${who}`;
    let changed;
    if (kind === "unlike") {
      [changed] = await redis([["DEL", mark]]);
      if (changed) await redis([["HINCRBY", field, id, -1]]);
    } else {
      [changed] = await redis([HOLD[kind] ? ["SET", mark, "1", "NX", "EX", HOLD[kind]] : ["SET", mark, "1", "NX"]]);
      if (changed) {
        const cc = String(req.headers["x-vercel-ip-country"] || "").toUpperCase();
        const extra = kind === "view" && /^[A-Z]{2}$/.test(cc) ? [["HINCRBY", `countries:${id}`, cc, 1]] : [];
        await redis([["HINCRBY", field, id, 1], ...extra]);
      }
    }
    const [n] = await redis([["HGET", field, id]]);
    res.setHeader("Cache-Control", "no-store");
    return res.end(JSON.stringify({ id, field, count: Math.max(0, Number(n) || 0), counted: Boolean(changed) }));
  } catch (e) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ error: "unavailable" }));
  }
};
