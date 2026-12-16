// The remaining Behance images for each project (all except Nest), added as one more section per case study.
// Each image is [address, caption, width, height]; a section has either img or sets of [heading, images].
const SCREENS = {
  temple: {
    stage: "Design",
    h: "More pages and sizes",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/deda0862716979.5a991ec79d6d3.jpg","Desktop welcome page with video and gallery",1400,679],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/26e5ad62716979.5a991ec79eeea.jpg","Desktop home page",1400,611],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f6a39c62716979.5a991ec79f439.jpg","Map and footer (1 of 2)",1400,655],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cc813662716979.5a991ec79f947.jpg","Map and footer (2 of 2)",710,431],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/6c46ad62716979.5a991ec79e997.jpg","Phone welcome page with video",302,691],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/7d8aab62716979.5a991ec79d42f.jpg","Phone footer",302,646],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/03da5a62716979.5a991ec79cf57.jpg","Phone footer, second version",302,646]
    ],
  },
  android: {
    stage: "Design",
    h: "More screens",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3356fa62718049.5a992884be491.jpg","Dashboard presentation",799,597]
    ],
  },
  shopapp: {
    stage: "Design",
    h: "More screens",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/b15c4562718585.5a992e131b9fc.jpg","Enter a new address",598,1066],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/078cbd62718585.5a992e1319e30.jpg","Empty wishlist",606,1068]
    ],
  },
  architecture: {
    stage: "Design",
    h: "More renders",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/54353962727355.5a996d7c6c19e.jpg","Apartment building (1 of 6)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/e4b70262727355.5a996d7c6af41.jpg","Apartment building, colour options (1 of 3)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/62057f62727355.5a996d7c6e47a.jpg","Apartment building, colour options (2 of 3)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/56e44362727355.5a996d7c6dced.jpg","Apartment building, colour options (3 of 3)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/4948a062727355.5a996d7c6cb0e.jpg","Apartment building (2 of 6)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/8b5cf962727355.5a996d7c6c5bd.jpg","Apartment building (3 of 6)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/f2ccbf62727355.5a996d7c6b74c.jpg","Apartment building (4 of 6)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/bb159f62727355.5a996d7c6f766.jpg","Apartment building (5 of 6)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/0381fc62727355.5a996d7c6ebfb.jpg","Apartment building (6 of 6)",1202,762],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/3a35de62727355.5a996d7c6df79.jpg","Living room interior",1280,500]
    ],
  },
  interiors: {
    stage: "Design",
    h: "More renders",
    sets: [
    ["Interiors", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ac5da062747339.5a9a11318fa6b.jpg","Bedroom",960,679],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/13aae462747339.5a9a113192b23.jpg","Bedroom, second lighting setup",960,690],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e44f5f62747339.5a9a113190f8d.jpg","Living room",960,687],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a56aef62747339.5a9a1131902d6.jpg","Reception area",800,600],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/2fe98162747339.5a9a11318e9dd.jpg","Spa treatment room",800,600],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4f941762747339.5a9a11318fee1.jpg","Spa treatment room, second render",800,600]
    ]],
    ["Exteriors", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/627a1b62747339.5a9a1131906aa.jpg","Apartment block",960,712],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/dddb8762747339.5a9a1131918f2.jpg","Apartment block, second render",960,712],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/2a43a162747339.5a9a11318f4f5.jpg","Commercial building with a curved facade",1332,513],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ee16b062747339.5a9a11318e776.jpg","High-rise apartments",832,513]
    ]]
    ],
  },
  models3d: {
    stage: "Design",
    h: "More models",
    sets: [
    ["Creatures and characters", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8577ce63213161.5aa95127ae747.jpg","Robot eyes",640,480],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/58b93263213161.5aa95127af368.jpg","Masked head",1400,1027],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/19adaa63213161.5aa95127b0be5.jpg","Red character head",1400,1027],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8bd43863213161.5aa95127b0f7d.jpg","Squirrel model in wireframe pose",640,480]
    ]],
    ["Products", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/249e3163213161.5aa95127afb90.jpeg","Drink on a table",1024,768],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/88b87063213161.5aa95127b071f.jpg","Mobile phone",1400,1027],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a8125b63213161.5aabc1142e8d9.jpg","Touchscreen phone (1 of 2)",1125,843],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6f37fc63213161.5aabc1142edd0.jpg","Touchscreen phone (2 of 2)",1125,843]
    ]],
    ["Buildings", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0cbce163213161.5aa95127b2508.jpg","Public building by day",1400,636],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/08af3663213161.5aa95127af811.jpg","Public building by night",1125,453],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f6299463213161.5aa95127b3952.jpg","House exterior",1400,1027],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/55d1fd63213161.5aa95127b0395.jpg","Cottages with tiled roofs",1125,453]
    ]]
    ],
  },
  vims: {
    stage: "Design",
    h: "The full design file",
    sets: [
    ["Process", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a33cb375603625.5d88cb167a687.jpg","Task flow",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a6726375603625.5d88cb1677353.jpg","Ideation and design phase",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e6688775603625.5d88cb167799a.jpg","Navigation map",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/882d9175603625.5d88cb167c77d.jpg","High-fidelity design with notes",1280,720]
    ]],
    ["Brand guideline", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9b3d2f75603625.5d88cb167d87a.jpg","Introduction and contents",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/fdbb8875603625.5d88cb167c2af.jpg","Logo signage",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3991f075603625.5d88cb167d173.jpg","Typography",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/47727075603625.5d88cb1676e10.jpg","Text hierarchy",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/51019f75603625.5d88cb167b526.jpg","Primary colours",1280,720]
    ]],
    ["Wireframes", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/58a9cf75603625.5d88cb1678535.jpg","Planning and incepting, menu open",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b25abd75603625.5d88cb16789c2.jpg","Planning and incepting",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f2aa8c75603625.5d88cb1679f6b.jpg","VIN lookup",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/da25f975603625.5d88cb1679583.jpg","VIN lookup, missing field",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e23ada75603625.5d88cb1679a68.jpg","VIN lookup with the menu open",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/08473975603625.5d88cb167b08c.jpg","Search dealers in a popup",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/edc4fe75603625.5d88cb16766af.jpg","VIN lookup results with details (1 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8d9cf275603625.5d88cb1678037.jpg","VIN lookup results with details (2 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c251a875603625.5d88cb167bb6d.jpg","VIN lookup results with details (3 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/67d00375603625.5d88cb167fc16.jpg","Payment table",960,540]
    ]],
    ["Nissan: home and planning", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7c884975603625.5d8a2f8294792.png","Home page (1 of 2)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/93ec3775603625.5d8a2f8293e1e.png","Home page (2 of 2)",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/1f385175603625.5c5152e641c5e.png","Module tiles",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/21d8b675603625.5c5152e642c00.png","Module tiles with a menu open",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/02bd8e75603625.5d8a2fe1ccf32.png","Dashboard (1 of 5)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/84e49375603625.5d8a2fe1cc29e.png","Dashboard (2 of 5)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/90680375603625.5d8a2fe1cc949.png","Dashboard (3 of 5)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9d254375603625.5d8a2fe1cdae7.png","Dashboard (4 of 5)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c5022b75603625.5d8a2fe1cd525.png","Dashboard (5 of 5)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/dfc1a475603625.5c5152e64193b.png","Upload and configure (1 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/92aeec75603625.5c5152e644aec.png","Upload and configure (2 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6464f075603625.5c5152e645b72.png","Upload and configure (3 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8d7cbe75603625.5c5152e641107.png","Upload and configure (4 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5dbdcb75603625.5c5152e645022.png","Upload and configure (5 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7157c675603625.5c5152e645e31.png","Upload and configure (6 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/47a68575603625.5c5152e642e41.png","Upload and configure (7 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/347cfb75603625.5c5152e643bbf.png","Upload and configure (8 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5f3b6675603625.5c5152e642354.png","Upload and configure (9 of 9)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8e7e9e75603625.5c5152e644072.png","Planning menu open (1 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2f75a275603625.5c5152e6446df.png","Planning menu open (2 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3a627475603625.5c5152e641eb5.png","Planning menu open (3 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9d9b4f75603625.5c5152e6427bd.png","Planning menu open (4 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8d46c075603625.5c5152e64152d.png","Planning menu open (5 of 5)",1366,999]
    ]],
    ["Nissan: qualification and payment", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/12205e75603625.5c5152e644d62.png","VIN lookup results",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2c45f475603625.5c5152e643066.png","Search dealers in a popup",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c1887a75603625.5c5152e645930.png","Alert message",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/76457275603625.5c5152e643728.png","VIN lookup form",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f849a575603625.5c5152e64551e.png","VIN lookup with the menu open",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c9176f75603625.5c5152e64343d.png","Details popup (1 of 2)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e7068a75603625.5c5152e64606b.png","Payment table (1 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/02755b75603625.5c5152e6468ab.png","Confirmation message",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/16925075603625.5c5152e6480e0.png","Search results (1 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b0afbb75603625.5c5152e648892.png","Search results with the menu open",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b20b1d75603625.5c5152e64977c.png","Search results (2 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c83e7275603625.5c5152e646ae6.png","Search results (3 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c87ae475603625.5c5152e649a38.png","Search results (4 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2c10d075603625.5c5152e648d15.png","Search results (5 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a0fcc975603625.5c5152e649195.png","Payment table (2 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/bd011975603625.5c5152e6473dd.png","Payment table (3 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3cc21b75603625.5c5152e6494b2.png","Details popup (2 of 2)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a8bbce75603625.5c5152e646f62.png","Lookup results",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2060f675603625.5c5152e648561.png","Lookup results with the menu open",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c0de1a75603625.5c5152e647ced.png","Lookup form (1 of 2)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f8c65d75603625.5c5152e64763e.png","Lookup form (2 of 2)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/d5eb7275603625.5c5152e646483.png","Lookup form with the menu open",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ecdcbc75603625.5c5152e647881.png","Search form",1366,1100]
    ]],
    ["Infiniti: home and planning", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e8d2be75603625.5c51537f85b0d.png","Module tiles",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/89832675603625.5c51537f88f47.png","Module tiles with a menu open",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6ea81075603625.5c51537f8a0df.png","Module tiles, default",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2f819375603625.5c51537f86cb9.png","Planning menu open (1 of 6)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/dbed1875603625.5c51537f8776c.png","Planning menu open (2 of 6)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/04318575603625.5c51537f8819b.png","Planning menu open (3 of 6)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4a8b1575603625.5c51537f89a22.png","Planning menu open (4 of 6)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/1e882075603625.5c51537f8a48c.png","Planning menu open (5 of 6)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a0595d75603625.5c51537f865f5.png","Planning menu open (6 of 6)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f71a6c75603625.5c51537f86fde.png","Upload and configure (1 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8b248475603625.5c51537f853f1.png","Upload and configure (2 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8eb65a75603625.5c51537f873a5.png","Upload and configure (3 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/500e6075603625.5c51537f884f7.png","Upload and configure (4 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/031d2275603625.5c51537f87acf.png","Upload and configure (5 of 5)",1366,999]
    ]],
    ["Infiniti: qualification and payment", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/55e58d75603625.5c51537f89d8e.png","Lookup results (1 of 2)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/393ced75603625.5c51537f85e6b.png","Details popup (1 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/be989f75603625.5c51537f8698e.png","Search dealers in a popup",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b0159275603625.5c51537f892da.png","Lookup form (1 of 3)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6b88ee75603625.5c51537f87e53.png","Lookup form (2 of 3)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/fe8d5875603625.5c51537f85776.png","Payment table (1 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5ae43b75603625.5c51537f8883a.png","Details popup (2 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8ae7d575603625.5c51537f8505c.png","Confirmation message",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4fc9a075603625.5c51537f8622c.png","Search results (1 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9024c475603625.5c51537f88b7b.png","Search results (2 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3ed72b75603625.5c51537f89675.png","Search results (3 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/21f11675603625.5c51537f8cee2.png","Search results (4 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/755caa75603625.5c51537f8c7e7.png","Search results (5 of 5)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/07dc6875603625.5c51537f8b20b.png","Search results with the menu open",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7c95e475603625.5c51537f8aba2.png","Lookup form with the menu open",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/51fed075603625.5c51537f8a7d8.png","Payment table (2 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/15aa6e75603625.5c51537f8af0d.png","Payment table (3 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e984ad75603625.5c51537f8d23b.png","Details popup (3 of 3)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2fbe9075603625.5c51537f8b5ca.png","Search form",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/fb738375603625.5c51537f8cb2d.png","Lookup results (2 of 2)",1366,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3df3d475603625.5c51537f8c46a.png","Lookup results with the menu open",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/68440c75603625.5c51537f8c09b.png","Lookup form (3 of 3)",1366,1100],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/caef5675603625.5c51537f8b95e.png","Alert message",1366,1100]
    ]],
    ["Visual design options with a car banner", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e9ad2875603625.5c51571182c9e.png","Icon home, blue (1 of 4)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/12ff8975603625.5c5157117e856.png","Upload form, blue (1 of 2)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/285dcb75603625.5c5157117ee3f.png","Icon home, blue (2 of 4)",1400,2237],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/55ead575603625.5c51571181575.png","Icon home with a side menu, blue",1199,1916],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/273dd875603625.5c5157117fe50.png","Icon home, blue (3 of 4)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f65f9575603625.5c5157117eb5d.png","Upload form, blue (2 of 2)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0972bf75603625.5c5157117f74f.png","Icon home, blue (4 of 4)",1400,2237],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7ce96275603625.5c5157117f251.png","Icon home, red (1 of 6)",1397,1863],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/78c10975603625.5c515711833a1.png","Icon home, red (2 of 6)",1400,2237],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/c6a8b075603625.5c51571180e38.png","Icon home with a side menu, red",1203,1921],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9428fa75603625.5c5157117fa5b.png","Icon home, red (3 of 6)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/837fd175603625.5c51571182f21.png","Icon home, red (4 of 6)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/68cd4b75603625.5c51571181f40.png","Icon home, red (5 of 6)",1400,2237],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/96d8ee75603625.5c51571182483.png","Icon home, red (6 of 6)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c22cc375603625.5c515711821a0.png","Upload form, red (1 of 2)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f342b675603625.5c515711862d0.png","Upload form, red (2 of 2)",1400,1555],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/48318575603625.5c51571181cec.png","Landing page, red",1366,1900],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7ce30c75603625.5c515711803c7.png","Landing page with the menu open",1366,1900],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4982cc75603625.5c5157117e39e.png","Landing page with a form",1366,1900]
    ]],
    ["More visual explorations", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/da6ace75603625.5c5157119273a.png","Form page, light blue",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fb2c0875603625.5c51571192462.png","Form page, dark blue",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/36b5c575603625.5c5157119461b.png","Results page, dark banner",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/54df5f75603625.5c51571192064.png","Results with a menu open (1 of 6)",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c7345575603625.5c51571195426.png","Results with a menu open (2 of 6)",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/944fc375603625.5c51571196d1e.png","Results with a menu open (3 of 6)",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2e282f75603625.5c51571196407.png","Results with a menu open (4 of 6)",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/62968375603625.5c51571198e4a.png","Results with a menu open (5 of 6)",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/58f9ec75603625.5c51571198bf8.png","Results with a menu open (6 of 6)",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f4e19875603625.5c515711958c2.png","Popup over the results",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/10c66a75603625.5c51571196891.png","Payment table popup (1 of 2)",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fe4b3c75603625.5c5157119611e.png","Payment table popup (2 of 2)",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/426d5875603625.5c51571197c6d.png","Vehicle range page",1400,2450],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/940fda75603625.5c51571197886.png","Form page with a factory banner",1366,2000],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/0dee9875603625.5c51571198308.png","Form page with a driving banner",1366,2000],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/18c8ca75603625.5c51571196f8c.png","Results page with a driving banner",1366,2000],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b1d4c875603625.5c51571197668.png","Module tiles with a car banner (1 of 2)",1366,2000],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a2103775603625.5c5157119743f.png","Module tiles with a car banner (2 of 2)",1366,2000]
    ]]
    ],
  },
  wireframes: {
    stage: "Design",
    h: "The full wireframe collection",
    sets: [
    ["ART digital transformation", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b3f16880574113.5ce524a5de5dc.jpg","Sign in, with notes (1 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/695b3680574113.5ce524a5dd9fc.jpg","Sign in, with notes (2 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0d723280574113.5ce524a5dc51e.jpg","Sign in, with notes (3 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d3da0280574113.5ce524a5db036.jpg","Find the account by email",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0be45380574113.5ce524a5dbe21.jpg","Find the account by name",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0676a180574113.5ce524a5dc9ba.jpg","Verification code",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d0395b80574113.5ce524a5dce4d.jpg","Account sign in",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/519ed280574113.5ce524a5dba77.jpg","App home, cards",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4a632180574113.5ce524a5dc765.jpg","App home, round icons",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8d7dcf80574113.5ce524a5dc2a8.jpg","App home, light version",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ded9e180574113.5ce524a5dde93.jpg","Workspace with a quick menu",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/73fcf380574113.5ce5256a5058f.jpg","Agent sign in",960,672],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3f8da980574113.5ce5256a510d4.jpg","Agent dashboard",960,672],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a8d5ad80574113.5ce5256a4f4e6.jpg","Agent dashboard with menus open (1 of 2)",960,672],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b243fa80574113.5ce5256a51b1b.jpg","Agent dashboard with menus open (2 of 2)",960,672],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/502c2e80574113.5ce5256a65886.jpg","ART dashboard with notes",1280,720]
    ]],
    ["Nissan Warranty EAZE: requests", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5d9e5a80574113.5ce5256a5138a.jpg","Home, request type",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/31c85f80574113.5ce5256a77deb.jpg","Home, new request",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b21f9880574113.5ce5256a4e0fd.jpg","Home, pre-approval",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a9c71680574113.5ce5256a4d0f5.jpg","Home, approval",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cdd6cf80574113.5ce5256a518cf.jpg","Dealer and customer details",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d734da80574113.5ce5256a772f6.jpg","Dealer details",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/15d74780574113.5ce5256a50c6f.jpg","Repair details",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/540f4b80574113.5ce5256a788fc.jpg","Approval details",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/84267880574113.5ce5256a78d6a.jpg","Repair information",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/77e3a980574113.5ce5256a7913b.jpg","Repair cost (1 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/954ae280574113.5ce5256a79374.jpg","Repair cost (2 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/15c3b580574113.5ce5256a7959e.jpg","Request reason",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c7df6b80574113.5ce5256a4d3ad.jpg","Bill of material",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5e7d9c80574113.5ce5256a4f74f.jpg","Comments",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/68318d80574113.5ce5256a4edf8.jpg","Attach files (1 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f6b67a80574113.5ce5256a79963.jpg","Attach files (2 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/542a2780574113.5ce5256a79f5b.jpg","Attach files (3 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ce706380574113.5ce5256a4e5a9.jpg","Choose a file (1 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5c0f680574113.5ce5256a79b92.jpg","Choose a file (2 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/76135480574113.5ce5256a50121.jpg","Generate request (1 of 7)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0dfcc980574113.5ce5256a4e380.jpg","Generate request (2 of 7)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1c5e9980574113.5ce5256a4f2ad.jpg","Generate request (3 of 7)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/34477580574113.5ce5256a4decd.jpg","Generate request (4 of 7)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/da775880574113.5ce5256a7a1c4.jpg","Generate request (5 of 7)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/08eeb480574113.5ce5256a7a617.jpg","Generate request (6 of 7)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/dcd5f880574113.5ce5256a7a8f8.jpg","Generate request (7 of 7)",960,720]
    ]],
    ["Nissan Warranty EAZE: review and search", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3b5acc80574113.5ce5256a50eb2.jpg","Search results and filters",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8ddc6380574113.5ce5256a4d84c.jpg","Report table",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/90c0fc80574113.5ce5256a51639.jpg","Dealer and customer review",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e6d10880574113.5ce5256a51f8e.jpg","Dealer, customer and product review",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/572ed780574113.5ce5256a5615b.jpg","Repair review",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/08f89980574113.5ce5256a523c8.jpg","Bill of material review",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ccbe6f80574113.5ce5256a526d7.jpg","Bill of material (1 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/71166880574113.5ce5256a529bf.jpg","Pre-approval request details",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5af8ad80574113.5ce5256a52e1b.jpg","Pre-approval result",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e385f880574113.5ce5256a53278.jpg","Approval",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/2ebf4780574113.5ce5256a53623.jpg","Approval history",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d0538f80574113.5ce5256a7acca.jpg","Home, pre-approval",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/93c9e880574113.5ce5256a7b17e.jpg","Pre-approval search",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/96485880574113.5ce5256a7eb6c.jpg","Pre-approval status",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d1ab2d80574113.5ce5256a7b54a.jpg","Pre-approval search form",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/07aea280574113.5ce5256a7bc18.jpg","Pre-approval search form with options",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3f8a6180574113.5ce5256a7bfcb.jpg","Request details (1 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0d739480574113.5ce5256a7c36f.jpg","Request details (2 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3257d380574113.5ce5256a7c601.jpg","Repair information",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d421b880574113.5ce5256a7c826.jpg","Comments",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/af65d380574113.5ce5256a7d795.jpg","Bill of material (2 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d05f6280574113.5ce5256a7db1d.jpg","Bill of material (3 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/272e0480574113.5ce5256a7d357.jpg","Generate request (1 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/b6a53180574113.5ce5256a7cabf.jpg","Generate request (2 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4f6f0680574113.5ce5256a7cf29.jpg","Generate request (3 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7c4e6880574113.5ce5256a7e315.jpg","Search with a list open",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/64444280574113.5ce5256a7e6be.jpg","Search results (1 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f5b04280574113.5ce5256a7e91d.jpg","Search results (2 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/08b9ed80574113.5ce5256a7edcd.jpg","Search with lists open",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d170a180574113.5ce5256a7f00c.jpg","Search request history (1 of 4)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/07d0e780574113.5ce5256a817c7.jpg","Search request history (2 of 4)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cd252780574113.5ce5256a7f44e.jpg","Search request history (3 of 4)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ad1e9280574113.5ce5256a7f6e3.jpg","Search request history (4 of 4)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8e5c6580574113.5ce5256a7f9d6.jpg","Request history results (1 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/98086380574113.5ce5256a7fe2e.jpg","Request history results (2 of 2)",960,720]
    ]],
    ["Nissan Warranty EAZE: option 1", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a804b280574113.5ce5256a6151b.jpg","Home cards",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/780b7580574113.5ce5256a5d500.jpg","Dealer information",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/24cad680574113.5ce5256a5d947.jpg","Dealer information with a quick menu",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7fa1a280574113.5ce5256a5db82.jpg","Approval category",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/840ca980574113.5ce5256a5ddfc.jpg","Repair information",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/26255980574113.5ce5256a5e057.jpg","Repair cost (1 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a209c780574113.5ce5256a5e2a2.jpg","Repair cost (2 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a2352280574113.5ce5256a60bcc.jpg","Request reason",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/593fb380574113.5ce5256a5e700.jpg","Document information",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/824d4e80574113.5ce5256a5eb2b.jpg","Choose a file",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4ea87d80574113.5ce5256a5ef86.jpg","Document attached",960,540]
    ]],
    ["Nissan Warranty EAZE: option 2 with a progress bar", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/33f1c780574113.5ce5256a5f672.jpg","Home cards",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c8b2f280574113.5ce5256a5face.jpg","Dealer information",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/301da480574113.5ce5256a62a0b.jpg","Approval category",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/df401a80574113.5ce5256a5fef6.jpg","Repair information",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/53341780574113.5ce5256a602e8.jpg","Repair cost (1 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1bcaab80574113.5ce5256a61e7a.jpg","Repair cost (2 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/24235780574113.5ce5256a61013.jpg","Request reason",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8b8a0b80574113.5ce5256a612a0.jpg","Document information",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5be69b80574113.5ce5256a622f7.jpg","Choose a file",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cd487780574113.5ce5256a62759.jpg","Document attached",960,540]
    ]],
    ["BASF EMpire: user pages", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/123a7d80574113.5ce5256a571d0.jpg","Competitor information",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5976f880574113.5ce5256a542b3.jpg","Add competitor information",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/90285f80574113.5ce5256a565c8.jpg","Competitor financials",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/afb95680574113.5ce5256a54844.jpg","Add competitor financials",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ceb73480574113.5ce5256a55079.jpg","Add a contact",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e17de180574113.5ce5256a55592.jpg","Internal reports",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d90f9b80574113.5ce5256a55cd8.jpg","Add an internal report",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dd398680574113.5ce5256a5583a.jpg","External reports",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ef9b3880574113.5ce5256a56f0c.jpg","Add an external report",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/47bf2e80574113.5ce5256a57a7b.jpg","Recently purchased documents",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6e0aca80574113.5ce5256a57d39.jpg","Add a purchased document",1400,1024]
    ]],
    ["BASF EMpire: administration", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dc3f6280574113.5ce5256a58093.jpg","Competitor details (1 of 6)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/75c8b380574113.5ce5256a58639.jpg","Competitor details (2 of 6)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/56764480574113.5ce5256a5a865.jpg","Competitor details (3 of 6)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d4549680574113.5ce5256a5b5d3.jpg","Competitor details (4 of 6)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/49865f80574113.5ce5256a5887e.jpg","Competitor details (5 of 6)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/89034a80574113.5ce5256a58adf.jpg","Competitor details (6 of 6)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/16f11280574113.5ce5256a58397.jpg","Add a competitor category",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/afc8fd80574113.5ce5256a5d2da.jpg","Add a competitor",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e9853180574113.5ce5256a5a0cd.jpg","Add competitor financials",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9b0dcc80574113.5ce5256a5adb0.jpg","Add a competitor document",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8fb6ce80574113.5ce5256a5ab0a.jpg","Contact list",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/43507780574113.5ce5256a5c204.jpg","Add a contact",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4127e080574113.5ce5256a5a337.jpg","Reports (1 of 4)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0a0d9d80574113.5ce5256a5a611.jpg","Reports (2 of 4)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/84983580574113.5ce5256a5c677.jpg","Reports (3 of 4)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/39645380574113.5ce5256a5998f.jpg","Reports (4 of 4)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/54963080574113.5ce5256a58fb3.jpg","Add a report (1 of 2)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f38c9480574113.5ce5256a594f2.jpg","Add a report (2 of 2)",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ba0cf380574113.5ce5256a5cb0c.jpg","Add a purchased document",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0cdde780574113.5ce5256a5bf5d.jpg","Full news",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1cb88180574113.5ce5256a5b313.jpg","Add news",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dafa7880574113.5ce5256a5cdbf.jpg","User list",1400,1024],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0d25d880574113.5ce5256a5d093.jpg","Add a user",1400,1024]
    ]],
    ["Al Rajhi Takaful", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4e13a780574113.5ce5256a66af6.jpg","Option 1, splash screen",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c9f58380574113.5ce5256a682c9.jpg","Option 1, sign in and home",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a283de80574113.5ce5256a66ea2.jpg","Option 2, splash screen",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/1d301480574113.5ce5256a66284.jpg","Option 2, sign in and home (1 of 2)",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b584cd80574113.5ce5256a686d3.jpg","Option 2, sign in and home (2 of 2)",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/13a84080574113.5ce5256a6b1e9.jpg","Option 3, splash screen",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9b7a3b80574113.5ce5256a6b75a.jpg","Option 3, sign in and home",1280,720]
    ]],
    ["Nissan shipment tracking", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5bf26680574113.5ce5256a6de9c.jpg","Shipment search, with notes (1 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3e741380574113.5ce5256a6936d.jpg","Shipment search, with notes (2 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/43bd9e80574113.5ce5256a697c8.jpg","Shipment search, with notes (3 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/42710a80574113.5ce5256a69a21.jpg","Search results",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/37689380574113.5ce5256a69e54.jpg","Results table (1 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c6e9c780574113.5ce5256a6a4e6.jpg","Results table (2 of 3)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/de46ea80574113.5ce5256a6c351.jpg","Results table with the column menu open (1 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1402b080574113.5ce5256a6a74a.jpg","Results table with the column menu open (2 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4b18e180574113.5ce5256a6a95a.jpg","Results table (3 of 3)",960,720]
    ]],
    ["Nissan P-DAP", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ff597a80574113.5ce5256a6dc52.jpg","Value editor",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a75b2c80574113.5ce5256a6cb94.jpg","Change a value in a popup",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/302c2280574113.5ce5256a6d3f1.jpg","Value detail popup",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/88b46d80574113.5ce5256a6da3b.jpg","Product value table",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/9f130d80574113.5ce5256a6d793.jpg","Vehicle comparison (1 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/951f6d80574113.5ce5256a6e300.jpg","Vehicle comparison (2 of 2)",960,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/474dba80574113.5ce5256a6e54f.jpg","Bubble chart",960,720]
    ]],
    ["Nissan VIMS: process and guideline", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/bf3b4a80574113.5ce5256a72090.jpg","Task flow",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3dcf8a80574113.5ce5256a700ab.jpg","Persona",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/36225e80574113.5ce5256a702c3.jpg","Understanding the application",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6d218f80574113.5ce5256a70701.jpg","Task flow by module",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5a8f1a80574113.5ce5256a70add.jpg","Ideation and design phase",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/044b5a80574113.5ce5256a70d2c.jpg","Navigation map, full",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/87650380574113.5ce5256a710ce.jpg","Navigation map",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/53153f80574113.5ce5256a727e3.jpg","Solution approaches and design goals",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7ab20580574113.5ce5256a719f6.jpg","Low-fidelity wireframes with notes (1 of 2)",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6db71d80574113.5ce5256a72346.jpg","Low-fidelity wireframes with notes (2 of 2)",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f2990280574113.5ce5256a72570.jpg","High-fidelity design with notes",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/bb83bf80574113.5ce5256a72ba7.jpg","Annotated brand layout",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a5992580574113.5ce5256a71740.jpg","Brand guideline, introduction",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a105ea80574113.5ce5256a76ea7.jpg","Brand guideline, logo signage",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f6045880574113.5ce5256a77691.jpg","Brand guideline, typography",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/69568480574113.5ce5256a77a24.jpg","Brand guideline, text hierarchy",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/00f6ca80574113.5ce5256a7848d.jpg","Brand guideline, colours",1280,720]
    ]],
    ["Nissan VIMS: wireframes", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/66dd3380574113.5ce5256a6ebd6.jpg","Home page cards",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7c30f980574113.5ce5256a734e0.jpg","Home page cards, grey version",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0555c480574113.5ce5256a6f238.jpg","File upload (1 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/9d1ccf80574113.5ce5256a6f46a.jpg","File upload (2 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/2c2ff580574113.5ce5256a7152c.jpg","VIN search (1 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/deb3c880574113.5ce5256a6f840.jpg","VIN search (2 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a08d6c80574113.5ce5256a71c2b.jpg","VIN lookup (1 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c30c8880574113.5ce5256a6fc72.jpg","VIN lookup, missing field (1 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/2eefc880574113.5ce5256a73768.jpg","Planning and incepting, menu open",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a45c0680574113.5ce5256a739ba.jpg","Planning and incepting",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/faaadd80574113.5ce5256a73e25.jpg","VIN lookup with the menu open",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/bb7fb080574113.5ce5256a74274.jpg","VIN lookup, missing field (2 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6c70e980574113.5ce5256a74655.jpg","VIN lookup (2 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/455ae380574113.5ce5256a74ac0.jpg","Search dealers in a popup",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/17119780574113.5ce5256a74f0c.jpg","VIN lookup results with details (1 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/13b92a80574113.5ce5256a7515c.jpg","VIN lookup results with details (2 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0fae1480574113.5ce5256a75548.jpg","VIN lookup results with details (3 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e993a980574113.5ce5256a7577d.jpg","Payment table (1 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4c71d280574113.5ce5256a75ba5.jpg","Payment table (2 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d32dc980574113.5ce5256a75db2.jpg","Module with the menu open",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c5edcc80574113.5ce5256a76584.jpg","Accounting module with the menu open",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/9b470880574113.5ce5256a76798.jpg","Analytics and reports with the menu open",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f689dc80574113.5ce5256a811f1.jpg","VIN lookup, Nissan theme",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/fcbd6780574113.5ce5256a815a0.jpg","Search dealers, Nissan theme",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6e29dd80574113.5ce5256a822f3.jpg","VIN lookup results, Nissan theme (1 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/344f2480574113.5ce5256a82bc3.jpg","VIN lookup results, Nissan theme (2 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/79e93680574113.5ce5256a82552.jpg","VIN lookup results, Nissan theme (3 of 3)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/75637f80574113.5ce5256a81ebe.jpg","Payment table, Nissan theme (1 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cb57cc80574113.5ce5256a82783.jpg","Payment table, Nissan theme (2 of 2)",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c16a4080574113.5ce5256a81a5a.jpg","Payment menu, Nissan theme",960,540],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/83823580574113.5ce5256a82dfd.jpg","Planning menu, Infiniti theme",960,540]
    ]]
    ],
  },
  cafeteria: {
    stage: "Design",
    h: "More of the process and every screen",
    sets: [
    ["Process", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f9ca0383688527.5d493c4f16bcd.jpg","Task flow",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/83c99c83688527.5d493c4f15f4f.jpg","Ideation and design phase",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/968ce483688527.5d493c4f15b3a.jpg","Navigation map",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f463d683688527.5d493c4f154d7.jpg","Low-fidelity sketch",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5b706183688527.5d493c4f14f04.jpg","High-fidelity overview",1280,720]
    ]],
    ["Brand guideline", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/af582e83688527.5d493c4f14a9c.jpg","Introduction and contents",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f6215783688527.5d493c4f14192.jpg","Logo signage",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/02e89c83688527.5d493c4f18c46.jpg","Typography",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f4797383688527.5d493c4f18062.jpg","Text hierarchy",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4633ea83688527.5d493c4f164af.jpg","Primary colours",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/36e4a783688527.5d493c4f17c6b.jpg","Secondary colours",1280,720]
    ]],
    ["Presentation", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/599e6783688527.5d4d53a125d4e.jpg","App screens in perspective",1400,1138],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/89d55783688527.5d4bea8ba8c1c.png","From wireframes to final screens",1041,453],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/345cf983688527.5d4a84aeb53b4.jpg","App kit",1400,5711]
    ]],
    ["Getting started", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/bdd73b83688527.5d43f08e2a6b7.jpg","Splash screen",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/27766c83688527.5d43f08e2bc1d.jpg","Introduction (1 of 2)",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/64895683688527.5d43f08e317f7.jpg","Introduction (2 of 2)",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c5055f83688527.5d43f08e30483.jpg","Welcome (1 of 2)",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4ca2d083688527.5d43f08e2ecca.jpg","Welcome (2 of 2)",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d12e5283688527.5d43f08e30005.jpg","Allow location (1 of 2)",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/62379583688527.5d43f08e2d98e.jpg","Allow location (2 of 2)",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f20c3c83688527.5d43f08e27592.jpg","Forgot password",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d78b8783688527.5d43f08e2aca2.jpg","Verify the phone number",1400,2804]
    ]],
    ["Menu and table booking", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/71b4e783688527.5d43f08e2cae0.jpg","Recently visited restaurants",1400,3434],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/44245983688527.5d43f08e2c174.jpg","Recipes menu",1400,3434],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3fed3f83688527.5d43f08e2d043.jpg","Burgers",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1279b283688527.5d43f08e30cc8.jpg","Soup and snacks",1400,2804],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1efd7d83688527.5d43f08e27add.jpg","Restaurant booking filters",1400,3434],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d00b6a83688527.5d43f08e3117d.jpg","Choose a time",1400,3434],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a5291683688527.5d43f08e2896b.jpg","Choose a table",1400,3434],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6934ad83688527.5d43f08e27f29.jpg","Table selected",1400,3434],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4fc9c983688527.5d43f08e283d4.jpg","Table selected, second version",1400,3434],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7a94f083688527.5d43f08e29ae8.jpg","Booking done",1400,3434]
    ]]
    ],
  },
  telekom: {
    stage: "Design",
    h: "More flow views",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a520b384174773.5d541e0a56753.png","Wireframes of the voice assistant flow",962,445],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/92ccd784174773.5d541e0a556c8.png","Voice assistant flow, first four screens",1000,508],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/177b2984174773.5d565fcd98da6.png","Flow with service choices",1400,548],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/bf9cb184174773.5d5684d2c3d89.png","The full flow, start to finish",1400,392],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/1d34c884174773.5d568248a8eb6.png","Step one of a solution",455,894]
    ],
  },
  iqan: {
    stage: "Design",
    h: "More analysis and wireframes",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/faeb1a85598153.5f592ca744452.png","UX analysis introduction",1400,10591],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a1a7bf85598153.5d80d7cb8043b.png","Asset map",960,643],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a24c9f85598153.5d80d7cb809eb.png","Asset map with the menu open (1 of 2)",960,643],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f64d6385598153.5d80d7cb7f6b9.png","Asset map with the menu open (2 of 2)",960,643],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/065d6585598153.5d80d7cb7dfc6.png","Existing screen beside the new screen",960,643]
    ],
  },
  pdap: {
    stage: "Design",
    h: "More screens",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f2bbb285857029.5d88cd9bc4fc1.png","Change an entry in a popup",1366,951],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3459e285857029.5d88cd9bc58f4.png","Product value table",1366,951]
    ],
  },
  basf: {
    stage: "Design",
    h: "Every page and admin form",
    sets: [
    ["Portal pages", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c3b84285857275.5d88cee4ad9c9.jpg","Home page (1 of 2)",1366,2322],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/63dd6785857275.5d88cee4b181c.jpg","Home page (2 of 2)",1366,2322],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a7ab5c85857275.5d88cee4ad4b0.jpg","Competitors page (1 of 2)",1366,3500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/de7b0685857275.5d88cee4af7d6.jpg","Competitors page (2 of 2)",1366,3500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f45b3485857275.5d88cee4a4bbf.jpg","Contact list (1 of 3)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/bb77a985857275.5d88cee4ab585.jpg","Contact list (2 of 3)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a618f985857275.5d88cee4abbeb.jpg","Contact list (3 of 3)",1366,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/d887e585857275.5d88cee4aa002.jpg","Reports and charts (1 of 3)",1366,2162],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/84678485857275.5d88cee4ac105.jpg","Reports and charts (2 of 3)",1366,2162],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6124ca85857275.5d88cee4afcaa.jpg","Reports and charts (3 of 3)",1366,2162],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/243a0585857275.5d88cee4aa4e9.jpg","Market information (1 of 2)",1366,1884],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2ef2e385857275.5d88cee4acf88.jpg","Market information (2 of 2)",1366,1884],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/41b92f85857275.5d88cee4ae88e.jpg","Competitor profile",1366,4000]
    ]],
    ["Administration", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ac4a1885857275.5d88cee4a2fb1.jpg","Competitor details (1 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/cab9a385857275.5d88cee49e5ba.jpg","Competitor details (2 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4478e485857275.5d88cee49fe6b.jpg","Competitor details (3 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/97eb9d85857275.5d88cee49ec5f.jpg","Competitor details (4 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5aedca85857275.5d88cee49f967.jpg","Competitor details (5 of 5)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e9888785857275.5d88cee4a0b31.jpg","Add a competitor category",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/25641585857275.5d88cee4a65fd.jpg","Add a competitor",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3c695685857275.5d88cee49f320.jpg","Add a competitor document",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3bb49985857275.5d88cee4a1193.jpg","Add competitor financials",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/59324985857275.5d88cee4a7223.jpg","Contact list, admin view",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/d6a3c285857275.5d88cee4a845a.jpg","Add a contact",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/abce7785857275.5d88cee4a7793.jpg","Administration list",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/61620f85857275.5d88cee4a590d.jpg","Add an entry",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6345c385857275.5d88cee49e109.jpg","Reports, admin view (1 of 4)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8a4d9685857275.5d88cee4a22de.jpg","Reports, admin view (2 of 4)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e4031985857275.5d88cee4a9847.jpg","Reports, admin view (3 of 4)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4171b885857275.5d88cee4a4017.jpg","Reports, admin view (4 of 4)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/0b24be85857275.5d88cee4a91cd.jpg","Add a report (1 of 2)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a7825985857275.5d88cee4a5fa6.jpg","Add a report (2 of 2)",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9c1e8d85857275.5d88cee4a6b62.jpg","Details form (1 of 2)",1366,2500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e2e90a85857275.5d88cee4aef91.jpg","Details form (2 of 2)",1366,2500]
    ]],
    ["Competitor information", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/68cf7885857275.5d88cee4a7dda.jpg","Competitor information list",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c2ae2985857275.5d88cee4b1eaf.jpg","Competitor information, second tab",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4826cc85857275.5d88cee4aab91.jpg","Add a competitor in a popup",1366,999],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2bf27985857275.5d88cee4ab02a.jpg","Add competitor details in a popup",1366,999]
    ]],
    ["Tablet and phone", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ecb0e685857275.5d88cee49da38.jpg","Tablet home page (1 of 2)",760,2700],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d667f085857275.5d88cee4b0f9f.jpg","Tablet home page (2 of 2)",760,1650],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/14e5ed85857275.5d88cee4a1e14.jpg","Tablet menu open",760,2700],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a3c9db85857275.5d88cee4a3b6c.jpg","Tablet page, full length",760,1200],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d6f2f885857275.5d88cee4a17dd.jpg","Tablet page with the menu open",760,1200],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/58776885857275.5d88cee4ac918.png","Phone home page",320,1500],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/2a116385857275.5d88cee4ac52f.png","Phone benchmark and analysis page",320,2400],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/1cc4c485857275.5d88cee4ae0af.png","Phone market information page",320,1800],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/30a24e85857275.5d88cee4b0335.png","Phone menu open",320,1500]
    ]]
    ],
  },
  ncf: {
    stage: "Design",
    h: "More screens",
    sets: [
    ["Package and documents", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/65142c85857585.5d88d77961443.jpg","Key features for the mobile app",1400,700],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6d3d9085857585.5d88d04a11ae3.png","Dashboard",720,1280],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/964fb685857585.5d88d04a13cfb.png","New package form",720,1280],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/dd6ccc85857585.5d88d04a1124d.png","New package, first step",720,1280],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4d725285857585.5d88d04a1659a.png","All documents",720,1280],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d3bc8285857585.5d88d04a14df6.png","Document submitted",720,1280]
    ]],
    ["Scan and sign", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/11e68385857585.5d88d04a16e1a.png","Scan a sample licence",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/44714e85857585.5d88d04a1743a.png","Reading the scanned licence",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/48159285857585.5d88d04a169c6.png","Draw a signature",720,1280]
    ]]
    ],
  },
  takaful: {
    stage: "Design",
    h: "More options",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ea122885858955.5d88d6fa441b4.jpg","Splash screen, dark version",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/fdf69685858955.5d88d6fa44840.jpg","Splash screen, option 1",1280,720],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/439b6685858955.5d88d6fa44ce2.jpg","Splash screen, option 3",1280,720]
    ],
  },
  empdash: {
    stage: "Design",
    h: "More layouts",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e7933489438249.5dfa2aee81b61.png","Dashboard with colour cards",1366,1080],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/66dcbd89438249.5dfcb9bce2991.png","Services grid",1366,1402]
    ],
  },
  admindash: {
    stage: "Design",
    h: "More layouts",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e6163989905861.5e0598542f875.png","Admin services grid",1366,1402]
    ],
  },
  loginscreens: {
    stage: "Design",
    h: "More screens",
    sets: [
    ["Sign-in directions", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/12b9e099991141.5efed8322a016.png","Network theme",1336,768],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/261ae499991141.5efed83228cb3.png","Circuit theme",1336,768],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/0ba66499991141.5efed83229330.png","Purple brain theme",1366,768]
    ]],
    ["Product catalogue", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/225eec99991141.5efee75f502a8.png","Specification list",1400,828],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c5d96b99991141.5efee75f50f4c.png","Specification detail",1400,828],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4dd6c699991141.5efee75f515fc.png","Product catalogue",1400,828],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/10ca2e99991141.5efee75f4f6c8.png","Product catalogue detail",1400,828]
    ]]
    ],
  },
  loginpage: {
    stage: "Design",
    h: "More screens",
    sets: [
    ["Sign in and sign up", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/2ada1e100014815.5eff4d739fe5a.png","Sign up card",1366,1080],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7f3f4f100014815.5eff4d73a1a23.png","Purple brain theme",1366,768],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/928ef9100014815.5eff4d73a25fe.png","Network theme",1336,768],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/868732100014815.5eff4d739f6e3.png","Circuit theme",1336,768]
    ]],
    ["Product catalogue", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0625dc100014815.5eff4d739e805.png","Specification list",1400,828],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1935b5100014815.5eff4d739ef44.png","Specification detail (1 of 2)",1400,828],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fd5880100014815.5eff4d739d404.png","Specification detail (2 of 2)",1400,828],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5c4d48100014815.5eff4d73a03b2.png","Product catalogue",1400,828]
    ]]
    ],
  },
  skills: {
    stage: "Design",
    h: "More screens",
    sets: [
    ["Employee profile", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fbb513100740637.5f0f4e7b9d3fa.png","Employee profile with skill rating and courses",1400,1596],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3be3f9100740637.5f0f4e7b9e49c.png","Add an entry from the profile",1400,1596],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e539b7100740637.5f0f4e7ba19f3.png","Edit details from the profile",1400,1596]
    ]],
    ["Manager view", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8cbe14100740637.5f0f4e7b9c3d8.png","Manager profile with teams and skill chart",1400,1579],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1b69ef100740637.5f0f4e7b9eb94.png","Team skill strength and ratings",1400,1304],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d9de51100740637.5f0f4e7ba0e6d.png","Full team list",1400,1608],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/87253e100740637.5f0f4e7b9db80.png","Filter panel",1400,1504]
    ]]
    ],
  },
  portfoliomgmt: {
    stage: "Design",
    h: "More of the process and every screen",
    sets: [
    ["Process", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9b3a17157536349.637b2e56804b1.png","Task flow",1400,620],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dc0eba157536349.637b2f3b3a58b.png","Task flow and user journey",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0e95fe157536349.637b2f3b396df.png","Ideation and design phase",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/75ba9c157536349.637b2f3b3d21a.png","Navigation map",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/180849157536349.637b2f3b3b46d.png","Solution approaches and design goals",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/64638a157536349.637b2f3b35965.png","Low-fidelity sketches",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/41d92e157536349.637b2f3b34741.png","High-fidelity designs (1 of 2)",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/07abb5157536349.637b2f3b31b23.png","High-fidelity designs (2 of 2)",1400,788]
    ]],
    ["Brand guideline", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/398680157536349.637b2f3b386a6.png","Introduction and contents",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/46bb60157536349.637b2f3b3c2ed.png","Logo signage",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8679c6157536349.637b2f3b3771b.png","Typography",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/47cba0157536349.637b2f3b3e1de.png","Text hierarchy",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a60e3f157536349.637b2f3b3f302.png","Primary colours",1400,792],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8182c6157536349.637b2f3b32932.png","Secondary colours",1400,788]
    ]],
    ["Final screens", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a85d0d157536349.637b2f744b2e1.png","Program manager dashboard",1400,826],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7a7436157536349.637b2f74476de.png","Project manager view",1400,826],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/42c7c6157536349.637b2f7449587.png","Forecast and revenue by project",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8ba8ee157536349.637b2f744c2bd.png","Contract details",1400,826],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d3ca26157536349.637b2f74466d6.png","Contract project tracking",1400,826]
    ]]
    ],
  },
  research: {
    stage: "Discover",
    h: "More slides",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d81891161191489.63c0f205bf930.jpg","Presentation cover",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0c4d55161191489.63c0f205c4627.jpg","The research stages",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/96f074161191489.63c0f205c73ea.jpg","Problem log",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d24cff161191489.63c0f205c8307.jpg","Workshop",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/adf88c161191489.63c0f205c2733.jpg","Problem interview",1400,788]
    ],
  },
  nanoprecise: {
    stage: "Design",
    h: "Project cover",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/295d71170904157.6465cce1e87ce.png","Project cover",1400,14285]
    ],
  },
  ppa: {
    stage: "Design",
    h: "Every step of the form",
    sets: [
    ["Create a note", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0e48a7174264941.649ee913e37fe.png","Policy section (1 of 4)",1400,1275],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cd8ccc174264941.649ee913e1af7.png","Policy section (2 of 4)",1400,1275],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/47e7bc174264941.649ee913d674f.png","Policy section (3 of 4)",1400,1275],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/96e44e174264941.649ee913dfd7c.png","Policy section (4 of 4)",1400,1275],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ee91bb174264941.649ee913da3e6.png","Add an entry in a popup",1400,1162],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2c1b9b174264941.649ee913e0b87.png","First section with documents (1 of 2)",1400,1162],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2a0ac5174264941.649ee913db643.png","First section with documents (2 of 2)",1400,1162],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/51e97d174264941.649ee913d576f.png","Financing section with documents",1400,1098],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d10f8d174264941.649ee913d307f.png","Last section, ready to submit",1400,903]
    ]],
    ["Lists", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e5840f174264941.649ee913d410d.png","Note summary by country",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1ab548174264941.649ee913d0d32.png","Notes grouped by region",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/673b8d174264941.649ee913dc871.png","Notes with status",1400,788]
    ]]
    ],
  },
  delivery: {
    stage: "Design",
    h: "More screens",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e2389f174265615.649eeb8d6730b.png","Commitments comparison chart",1400,1005]
    ],
  },
  idareports: {
    stage: "Design",
    h: "More views",
    sets: [
    ["Tables", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1dc465174265885.649eec9c1373b.png","Commitments table",1400,1289],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d4a5ea174265885.649eec9c0ec95.png","Commitments table with more years",1400,1281],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/824d70174265885.649eec9c0db60.png","Commitments with rows expanded and filters open",1400,1281]
    ]],
    ["Charts", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/555b94174265885.649eec9c12967.png","Commitments by year with filters open",1400,1281],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/739ae3174265885.649eec9c06eab.png","Total commitments by year",1400,894],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ea7e75174265885.649eec9c0978f.png","Total commitments with the sort menu open",1400,894],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6efab7174265885.649eec9c11cc0.png","Total commitments with trend lines",1400,894],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e73270174265885.649eec9c0ff6b.png","Total commitments with filters open",1400,894],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d494de174265885.649eec9c08b8a.png","Commitments by lending instrument",1400,1107]
    ]]
    ],
  },
  redenom: {
    stage: "Design",
    h: "Every step of the flow",
    sets: [
    ["Payment schedule", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/bed397174266323.649eee45b8f47.png","Schedule table at full width (1 of 2)",1400,807],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c41aa1174266323.649eee45baa72.png","Schedule table at full width (2 of 2)",1400,807],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0c709b174266323.649eee45b8366.png","Payment schedule step (1 of 4)",1400,807],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9dabf9174266323.649eee45b7621.png","Payment schedule step (2 of 4)",1400,807],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/64e498174266323.649eee45b3665.png","Payment schedule step (3 of 4)",1400,807],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9c99fa174266323.649eee45b4258.png","Payment schedule step (4 of 4)",1400,807]
    ]],
    ["Agreement and review", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/825d11174266323.649eee45b6afa.png","Legal agreement step (1 of 2)",1400,789],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/43e170174266323.649eee45ade5a.png","Legal agreement step (2 of 2)",1400,807],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3caa31174266323.649eee45b9d09.png","Last step (1 of 3)",1400,789],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/eb737b174266323.649eee45b046f.png","Last step (2 of 3)",1400,789],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/036f46174266323.649eee45b2a5b.png","Last step (3 of 3)",1400,789],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6bf3bc174266323.649eee45b4e67.png","Submission confirmed",1400,789],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dcbf30174266323.649eee45b1da8.png","Records waiting for redenomination",1400,788]
    ]]
    ],
  },
  realloc: {
    stage: "Design",
    h: "Every step of the flow",
    sets: [
    ["Source and target", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/39f96b174266571.649eef5663ecf.png","Source allocation, start",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a99819174266571.649eef5665351.png","Source allocation table",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/64ad60174266571.649eef56705ca.png","Target allocation, start",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/94b985174266571.649eef566c453.png","Choose countries in a full table",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1fb8e9174266571.649eef566b743.png","Adjust an allocation in a popup",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/502449174266571.649eef566d2d1.png","Allocation table, filled in",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ddf9be174266571.649eef5672597.png","Allocation table",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/921656174266571.649eef566a556.png","Choose countries in a popup",1400,788]
    ]],
    ["Comments and review", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7268b4174266571.649eef56627a6.png","Comments and attachments",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e08811174266571.649eef5667ea5.png","Review, source and target side by side",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c8ddaa174266571.649eef5668ffb.png","Submission confirmed",1400,788]
    ]]
    ],
  },
  ida: {
    stage: "Design",
    h: "Every screen at full size",
    sets: [
    ["Summary", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/d2850a174267123.649ef16bd3db7.png","Summary in US dollars",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/516cf7174267123.649ef16bd5738.png","Summary in US dollars, actual and pipeline selected",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/6cd0e7174267123.649ef16bd0709.png","Summary with pipeline",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/a5e725174267123.649ef16bd8ebf.png","Summary with pipeline in SDR",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/b08f70174267123.649ef16bcf70f.png","Summary in SDR",444,858]
    ]],
    ["Regions", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/05ad95174267123.649ef16bda7c6.png","Countries in a region",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/0ae93f174267123.649ef16bd492f.png","Regional allocation",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/92a184174267123.649ef16bd21be.png","National allocation by region (1 of 3)",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/31db58174267123.649ef16bd166d.png","National allocation by region (2 of 3)",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/5f2e45174267123.649ef16bd6277.png","National allocation by region (3 of 3)",444,858]
    ]],
    ["Windows", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/49a0a7174267123.649ef16bd9af8.png","Concessional windows",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/4e0ffb174267123.649ef16bd3024.png","Concessional windows with pipeline",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/6f36e7174267123.649ef16bd8011.png","Non-concessional windows",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/4a599e174267123.649ef16bd707a.png","Non-concessional windows with pipeline",444,858]
    ]],
    ["Menu and documents", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/d08e07174267123.649ef16bdb510.png","Profile menu",444,858],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/c5367b174267123.649ef16bdc13b.png","Documents",444,858]
    ]]
    ],
  },
  commit: {
    stage: "Design",
    h: "More breakdowns",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/603154174269505.649efa3411d6a.jpg","Commitments by IDA window",1400,1080],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ff856d174269505.649efa341e64e.jpg","Commitments by lending group",1400,1078],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ad0c3d174269505.649efa34219e2.jpg","Commitments by IDA window, two lines",1400,1080]
    ],
  },
  ibrd: {
    stage: "Design",
    h: "Both resolutions, full screens",
    sets: [
    ["Summary", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5ce8b6174269923.649efba7cef6f.png","Summary since inception",1400,1101],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ac216e174269923.649efba7ccff6.png","Summary of active subscriptions",1400,1101]
    ]],
    ["Resolution", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9f062d174269923.649efba7cfb1a.png","Resolution 663, general capital increase",1400,988],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/107baf174269923.649efba7d13aa.png","Resolution 664, selective capital increase",1400,988]
    ]],
    ["Country", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/238606174269923.649efba7ce379.png","Country view, selective capital increase",1400,813],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c9f3d5174269923.649efba7d0834.png","Country view, general capital increase",1400,809]
    ]]
    ],
  },
  idafinance: {
    stage: "Design",
    h: "Every form and list",
    sets: [
    ["Signatory and address", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3cb5e8174270111.649efc59eae94.png","Signatory details with upload",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a4ce51174270111.649efc59ecae4.png","Signatory details, saved",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f478fe174270111.649efc59e057d.png","Address details, filled in",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ad6ad2174270111.649efc59e2b0f.png","Address details, empty",1400,789]
    ]],
    ["Correspondence and lists", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e95e7c174270111.649efc59e67ff.png","Correspondence details, being chosen",1400,789],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b37744174270111.649efc59ea008.png","Correspondence details",1400,789],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fe668c174270111.649efc59e7631.png","Correspondence in a full view",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a6dde5174270111.649efc59ef0aa.png","Record list",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6e2056174270111.649efc59ebc86.png","Records by country",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/358460174270111.649efc59e91b9.png","Grouped records",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b344c0174270111.649efc59de73f.png","Records by country, other tabs (1 of 2)",1400,788],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7d82ce174270111.649efc59e59b4.png","Records by country, other tabs (2 of 2)",1400,788]
    ]]
    ],
  },
  dataroom: {
    stage: "Design",
    h: "More chart states",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7834ea176359329.64c349117c920.png","Choose countries from a list",1400,649],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5a9578176359329.64c349117d929.png","Country search",1400,649],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/16b69e176359329.64c349117e93a.png","One country selected",1400,649],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dbb5af176359329.64c3491182b56.png","Two countries selected",1400,649],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/60269f176359329.64c3491181e48.png","Filters open",1400,649]
    ],
  },
  splitdine: {
    stage: "Design",
    h: "More screens",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c7bab8177144833.64e84004e9a5f.png","Project cover",946,32768],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/75f5a4177144833.64d9d916795a1.png","Welcome",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/b74312177144833.64d9d9167e98f.png","Create an account",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/f8c073177144833.64d9d9167f2a7.png","Sign in with email or phone",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/7d88c2177144833.64d9d9167b6e0.png","Sign in with email",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/380b47177144833.64d9d9167617f.png","Sign in with a phone number",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/20012b177144833.64d9d91676af9.png","Verification code, being entered",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/eef878177144833.64d9d91674dff.png","Verification code, ready to resend",483,975]
    ],
  },
  laundry: {
    stage: "Design",
    h: "More screens",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d4844e181210527.651aa0cf6e9ce.png","Project cover",1012,32768],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/273b17181210527.6517f841ae3b7.png","Welcome",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/c23eca181210527.6517f841adaac.png","How to use: request a pick up",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/f6be45181210527.6517f841ad068.png","How to use: cleaning, washing and pressing",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/94fe65181210527.6517f841ac672.png","Sign in with email or phone",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/b6c586181210527.6517f841aac46.png","Sign in with email",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1e56ba181210527.6517f841af25d.png","Track an order",1400,5413],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/276ae0181210527.6517f841b16bb.png","Money transfer",483,975]
    ],
  },
  fitness: {
    stage: "Design",
    h: "More screens",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d862e2181849015.6523886b5869b.png","Project cover",1200,31183],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/e18bf9181849015.6523886b57319.png","Introduction: workouts and nutrition plans",375,812],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/ef6a2e181849015.6523886b54cdb.png","Introduction: stay motivated",375,812],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/789bcb181849015.6523886b50c29.png","Create an account",375,812],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/669b85181849015.6523886b52d2e.png","Complete the profile",395,830],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/0ac2f3181849015.6523886b55659.png","Welcome after sign up",375,812],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/cf1aca181849015.6523886b4ff59.png","Sign in",375,812],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/886933181849015.6523886b5184d.png","Notifications",375,812]
    ],
  },
  robin: {
    stage: "Design",
    h: "Every screen at full size",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/030e9f185351149.656350d7b950b.png","Project cover",1146,32768],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/6e661c185351149.65623d2743b8a.png","Splash screen",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/797cd8185351149.65623d2745a98.png","Home with trending coins",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/94dcb0185351149.65623d2743125.png","Home, second version",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/ee2021185351149.65623d27483f1.png","Coin detail with price chart",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/cb843e185351149.65623d27451ff.png","Exchange options",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/2c3197185351149.65623d2747c40.png","Transactions",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/53d19f185351149.65623d2742937.png","Deposit",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/e3663a185351149.65623d2748e4a.png","Coupons and referrals",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/0ebee2185351149.65623d2744a88.png","Portfolio",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/2f4abd185351149.65623d2746676.png","Market list",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/528ff9185351149.65623d2744300.png","Secure the account with a fingerprint",483,975]
    ],
  },
  rest: {
    stage: "Design",
    h: "Project cover",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/daa91a188353005.659b01a815eec.png","Project cover",1068,32768]
    ],
  },
  voda: {
    stage: "Design",
    h: "Every screen at full size",
    sets: [
    ["Cover", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e5e253191853981.65d377e6839d5.png","Project cover",1200,32310]
    ]],
    ["Getting started", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/0ca178191853981.65d2f5e1bed9e.png","Welcome",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/d0fd11191853981.65d2f5e1bb658.png","How to use the app (1 of 3)",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/09dbfb191853981.65d2f5e1c4159.png","How to use the app (2 of 3)",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/cd95a7191853981.65d2f5e1b7dd5.png","How to use the app (3 of 3)",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/5383b5191853981.65d2f5e1bf827.png","Sign in with email",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/e929de191853981.65d2f5e1b8e64.png","Sign in with email or phone",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/02dd37191853981.65d2f5e1c14d3.png","Sign in with a phone number",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/7f4965191853981.65d2f5e1b863a.png","Verification code, being entered",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/aa6be3191853981.65d2f5e1c305d.png","Verification code",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/a92bef191853981.65d2f5e1bae60.png","Account confirmed",483,975]
    ]],
    ["Find a store and a plan", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/8a4fbd191853981.65d2f5e1c0a6d.png","Stores on the map",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/ffee34191853981.65d2f5e1bd441.png","Store details",483,975],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/e2a34c191853981.65d2f5e1be5ce.png","Broadband store list (1 of 2)",483,1350],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/4e9fb3191853981.65d2f5e1c203e.png","Broadband store list (2 of 2)",483,1350],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/a1c3e9191853981.65d2f5e1c2869.png","Choose a delivery date and time",483,1231],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/07187e191853981.65d2f5e1bcb8c.png","Promotion plans",483,1122]
    ]],
    ["Order and track", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/dfc857191853981.65d2f5e1ba3ea.png","Broadband services",483,1231],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/4eeac8191853981.65d2f5e1bdddc.png","Track an order",483,1432],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/680966191853981.65d2f5e1b9918.png","Directions to the store",483,1550],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/ed92f3191853981.65d2f5e1c029b.png","Money transfer",483,1059],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/629e28191853981.65d2f5e1bc0da.png","Payment methods",483,1059]
    ]]
    ],
  },
  vlog: {
    stage: "Design",
    h: "Project cover",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d6edd8219497639.67b3681806851.png","Project cover",810,32768]
    ],
  },
  shop: {
    stage: "Design",
    h: "Project cover",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4bd1f7239965713.69346fccd37ec.png","Project cover",1200,32390]
    ],
  },
  clock: {
    stage: "Design",
    h: "Every screen at full size",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4d9bb2240013137.6936f9db22473.png","Project cover",1200,26127],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/99371a240013137.6935ce042f4b0.png","Clock-in confirmed after the selfie check",585,1266],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/1786b4240013137.6935ce0430374.png","On shift",585,1266],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/9f0066240013137.6935ce042f975.png","On a break, ready to go back to work",585,1266],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/99e005240013137.6935ce0431256.png","Back on shift",585,1266],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/bb13a4240013137.6935ce042ffaa.png","Confirm the hours before clocking out",585,1266],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/4a1dc5240013137.6935ce0430e0d.png","Clock-out confirmed",585,1266],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/415336240013137.6935ce0430808.png","Clocked out for the day",585,1266]
    ],
  },
  verano: {
    stage: "Design",
    h: "Every dark theme screen",
    sets: [
    ["Cover", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/54064c255192551.6a992e4ac0aca.png","Project cover",1276,16377]
    ]],
    ["Top menu version", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b68c98255192551.6a992e4ac037c.png","Overview, introduced with the top menu",1400,14852],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/84bc08255192551.6a992e4abd73d.png","Overview",1400,987],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/01db59255192551.6a992e4abf672.png","Growth",1400,1056],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/593af1255192551.6a992e4abde01.png","Retention",1400,1426]
    ]],
    ["Side menu version", [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ad9897255192551.6a992e4abe475.png","Overview with the side menu",1400,1173],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/decd03255192551.6a992e4abd0d0.png","Overview with the side menu collapsed",1400,1127],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/620003255192551.6a992e4abfcf6.png","Monthly dashboard with the side menu",1400,1409],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6395cc255192551.6a992e4abf085.png","Monthly dashboard with the top menu",1400,1366],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2d5007255192551.6a992e4abc2dd.png","Exports: choose datasets and download again",1400,1313]
    ]]
    ],
  },
  ahara: {
    stage: "Design",
    h: "From the case study slides",
    img: [
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/551fd3259531101.6b14fb6e13aab.png","The challenge and the solution",1400,1079],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/74fda8259531101.6b14fb6e1228d.png","Design process, from problem to product",1400,1044],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/17b50f259531101.6b14fb6e118cb.png","Personas: Priya and Neha",1400,963],
      ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/59d181259531101.6b14fb6e13117.png","Problem statement, how might we questions and design principles",1400,1327]
    ],
  }
};
for (const [id, part] of Object.entries(SCREENS)) CASES[id].sections.push(part);
