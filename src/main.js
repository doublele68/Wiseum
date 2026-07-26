import * as THREE from 'three';

const baseQuoteTexts = [
  "人真正的成熟，是能在喧哗里守住自己的节奏。",
  "所谓远方，不只是距离，也是心里尚未抵达的诚实。",
  "一个人愿意慢下来，世界才会露出更细的纹理。",
  "我们以为选择改变生活，其实选择也在改变我们。",
  "沉默不是空白，它常常是灵魂正在整理自己。",
  "把一件小事认真做好，就是向混乱温柔地宣告秩序。",
  "真正的勇敢，不是没有恐惧，而是带着恐惧仍然向前。",
  "时间不会回答所有问题，但会筛掉许多不必回答的问题。",
  "被看见是一种幸运，被理解是一种更深的抵达。",
  "人生的转弯处，常藏着后来才懂的宽阔。",
  "不要急着证明自己，稳定地成为自己更有力量。",
  "善良若没有边界，最终会变成对自己的亏欠。",
  "所有关系的长久，都需要一点尊重和一点余地。",
  "越是重要的事，越值得用安静的心去靠近。",
  "真正属于你的路，走起来未必轻松，却会让你更像自己。",
  "生活偶尔失序，并不代表你失去了方向。",
  "有些答案不是想出来的，是经历之后慢慢长出来的。",
  "自律不是把自己变硬，而是把愿望照顾得更久。",
  "一颗心变得辽阔，往往从承认自己的有限开始。",
  "不要轻易嘲笑别人的执着，那可能是他活下去的光。",
  "好的相遇，会让人更愿意善待这个世界。",
  "真正的自由，是能选择，也能承担选择之后的生活。",
  "你不必成为所有人的答案，只要不背离自己的问题。",
  "每一次认真告别，都是为新的抵达腾出位置。",
  "把日子过深，不一定要把日子过满。",
  "越清醒的人，越懂得给自己保留柔软。",
  "很多改变看似突然，其实早在心里酝酿了很久。",
  "理解不是赞同，而是愿意先把对方放进眼里。",
  "一个人能承认脆弱，说明他已经开始变得坚固。",
  "生活的答案常常很朴素：吃饭，睡觉，继续走。",
  "热爱不是永远沸腾，而是冷下来后依然愿意靠近。",
  "真正的成长，是不再用别人的尺子惩罚自己。",
  "世界很大，但人的安定往往来自一处小小的确定。",
  "别把暂时的停顿误认成失败，那也可能是蓄力。",
  "温柔不是退让，而是有力量时仍然选择不伤人。",
  "有些路只能独自走，但不代表你始终孤单。",
  "命运给人的礼物，常常先伪装成一场迟到。",
  "当你愿意照顾当下，未来就不再只是焦虑的名字。",
  "真正的亲密，是允许彼此有不同的天气。",
  "不要害怕重新开始，很多清澈都来自一次清空。",
  "一个人最好的状态，是温和地坚定，清楚地松弛。",
  "把注意力还给生活，生活才会把细节还给你。",
  "最深的孤独，有时会引你找到最真的自己。",
  "世界不会因为你慢一点就关闭入口。",
  "珍贵的不是永远正确，而是愿意一次次修正。",
  "有些美好不会喧哗，只在你认真生活时靠近。",
  "人要学会把遗憾放下，但不必把记忆抹去。",
  "你走过的每一步，都在替未来的自己铺路。",
  "真正的力量，是在复杂里仍能保持清明。",
  "愿你拥有出发的勇气，也拥有停靠的安心。",
  "真正的安静，不是没有声音，而是不再被每一种声音牵走。",
  "一个人开始照顾自己的节奏，生活就会慢慢长出秩序。",
  "有些光不刺眼，却足够让人走过很长的夜。",
  "不要把所有迟到都看成错过，有些抵达需要绕路。",
  "你越能接住自己的不完美，越能靠近真实的自由。",
  "清醒不是冷漠，而是知道什么值得投入热情。",
  "被生活磨过的人，若仍愿意温柔，便格外珍贵。",
  "有时候不是路太远，而是心还没有准备好出发。",
  "真正的答案，常常安静地藏在反复生活的细节里。",
  "别急着定义今天，它也许正在替明天铺路。",
  "一个人能把普通日子过好，本身就是很深的能力。",
  "善待自己不是纵容，而是不再用苛刻伪装上进。",
  "有些人出现，是为了提醒你仍然值得相信。",
  "越重要的选择，越需要给心一点沉淀的时间。",
  "生活不是一场证明题，很多时候只是一次练习。",
  "你无需赢过所有人，只要不再输给旧日的自己。",
  "真正的勇气，有时是承认自己需要休息。",
  "一个人若能保持好奇，就不会轻易被生活变旧。",
  "温柔的人不是没有锋芒，而是知道锋芒该往哪里放。",
  "有些沉默不是退让，是在给理解留下空间。",
  "把心放稳，许多风就只是经过。",
  "人生最好的转折，往往先以不确定的样子出现。",
  "不要因为一段暗处，就怀疑自己不属于光。",
  "真正的陪伴，是允许对方按照自己的速度展开。",
  "你认真走过的弯路，也会成为后来脚下的平地。",
  "有些告别不是失去，而是把彼此还给更宽的世界。",
  "愿望如果被认真对待，就会慢慢变成方向。",
  "不是所有问题都需要立刻解决，有些需要先被看见。",
  "保持柔软，不代表放弃边界。",
  "生活会奖励那些愿意持续修正的人。",
  "每一次重新整理自己，都是一次安静的重生。",
  "你可以慢一点，只要没有离开自己的方向。",
  "真正的成长，是能和过去的自己温和相处。",
  "有些路越走越窄，是为了逼你看见另一扇门。",
  "安定不是没有变化，而是在变化里仍有自己的中心。",
  "请相信，认真生活的人不会永远被忽略。",
  "很多珍贵的东西，都不适合用匆忙去抵达。",
  "孤独若被好好安放，也会成为一种清澈。",
  "真正的明白，不是说服别人，而是不再反复说服自己。",
  "让日子变好的，常常是一点点看似微小的坚持。",
  "人最难得的状态，是看清之后仍愿意热爱。",
  "不要让短暂的低谷，替你定义漫长的人生。",
  "你给世界的善意，未必立刻回来，但会改变你看世界的方式。",
  "有些遗憾会留下，但它们不必成为你的全部。",
  "当你不再急于抵达，路上的风景才开始说话。",
  "真正的自信，是不需要把别人变小来证明自己。",
  "愿你在热闹里不迷失，在安静里不荒凉。",
  "每一次愿意开始，都是对未来的一次投票。",
  "理解自己，是理解世界之前很重要的一步。",
  "有些美好需要耐心，因为它们不愿意被粗糙地拥有。",
  "一个人的光，不必照亮所有地方，只要不熄灭。",
  "生活的厚度，来自你愿意认真感受的那些瞬间。",
  "真正的告别，是不再把自己困在旧问题里。",
  "你不必时时坚强，也能继续往前。",
  "世界的辽阔，常常从你愿意换一个角度开始。",
  "有些答案会迟到，但不会辜负真正准备好的人。",
  "请把注意力交给值得的人和事，心会因此变轻。",
  "一个人越能安放自己，越不害怕外界的摇晃。",
  "好的生活，不是没有阴影，而是知道光从哪里来。",
  "愿你既能穿过人群，也能安顿独处。",
  "真正的关系，是彼此靠近时不必缩小自己。",
  "把每一天过得具体，焦虑就少了一点抽象的重量。",
  "不要急着成为答案，有时候做一个好问题也很珍贵。",
  "生活总会有风，但你可以慢慢学会站稳。",
  "你所经历的复杂，会在某天变成理解别人的能力。",
  "很多时候，温和比用力更接近长久。",
  "愿你在不确定中，仍保有选择善意的能力。",
  "真正的富足，是心里有可以回去的地方。",
  "每一次把自己照顾好，都是在认真回应生命。",
  "你可以拥有锋芒，也可以选择不轻易伤人。"
];
const APP_DATA_KEY = 'quoteGalleryAppDataV2';
const CURRENT_USER_KEY = 'quoteGalleryCurrentUser';
const activeUser = localStorage.getItem(CURRENT_USER_KEY) || '';
const appData = JSON.parse(localStorage.getItem(APP_DATA_KEY) || '{"publishedQuotes":[],"version":0}');
appData.publishedQuotes ||= [];
appData.version ||= 0;
const allQuoteItems = [
  ...baseQuoteTexts.map((content, index) => ({ id: 'base-' + String(index + 1).padStart(3, '0'), content, author: 'doublele', builtIn: true })),
  ...appData.publishedQuotes.map((item) => ({ ...item, builtIn: false }))
];
function userStorageKey(username = activeUser) { return 'quoteGalleryUserV2:' + username; }
function readUserData(username = activeUser) { return username ? JSON.parse(localStorage.getItem(userStorageKey(username)) || '{}') : {}; }
function saveAppData() { localStorage.setItem(APP_DATA_KEY, JSON.stringify(appData)); }
const palette = ['#9db7a5', '#c5a46b', '#8ea4cf', '#be8c88', '#9a8bb7', '#82a8a1', '#d6a36a', '#8fb0bd'];
const hotCommentPool = ['像是在替我说出今天的心情。', '这句话适合慢慢看，不适合匆匆划过。', '读完有一种被轻轻推了一下的感觉。', '愿我也能把这句话带回生活里。', '越简单，越需要一点时间才懂。'];
const mockUsers = ['山间来信', '慢读者', '灯下人', '回声旅客', '春日迟迟', '拾句者'];
const mockTimes = ['2分钟前', '18分钟前', '1小时前', '昨天 21:08', '前天 09:32', '3天前'];
function makeMockComment(text, seed) {
  return { user: mockUsers[seed % mockUsers.length], time: mockTimes[seed % mockTimes.length], text };
}
function normalizeComment(comment, seed = 0) {
  if (typeof comment === 'string') return makeMockComment(comment, seed);
  return { user: comment.user || mockUsers[seed % mockUsers.length], time: comment.time || mockTimes[seed % mockTimes.length], text: comment.text || '' };
}
const persisted = readUserData();
const requestedGalleryMode = localStorage.getItem('quoteGallerySpaceMode') || 'public';
function quoteItemsForMode(mode) {
  if (mode === 'favorites') return allQuoteItems.filter((item) => (persisted.favorites || []).includes(item.id));
  if (mode === 'published') return allQuoteItems.filter((item) => item.createdBy === activeUser);
  return allQuoteItems;
}
let currentGalleryMode = requestedGalleryMode;
let quoteItems = quoteItemsForMode(currentGalleryMode);
if (!quoteItems.length && currentGalleryMode !== 'public') {
  currentGalleryMode = 'public';
  localStorage.setItem('quoteGallerySpaceMode', 'public');
  quoteItems = quoteItemsForMode('public');
}
const settings = { showHotComments: true };
const EYE_HEIGHT = 2.08;
const FRAME_SURFACE_OFFSET = 0.62;
const FRAME_EDGE_CLEARANCE = 3.2;

const app = document.querySelector('#app');
app.innerHTML = '<main class="experience"><canvas id="gallery"></canvas><section class="hud"><div class="brand"><span class="brand-mark"></span><div><strong>话展</strong><span>每一句话，都值得深思</span></div></div><div class="movement guide" id="movementGuide"><b>WASD</b><span>行走</span><span>方向键/拖动转向</span></div><div class="userbar"><span id="userName"></span><button id="publishOpen">发表</button><button id="logoutButton">退出</button></div></section><div class="reticle" aria-hidden="true"></div><aside class="nearby" id="nearby"></aside><section class="frame-panel" id="framePanel"><div class="frame-panel-head"><p id="framePanelTitle">话框</p><button id="closePanel" aria-label="关闭">×</button></div><div class="frame-actions"><button id="likeButton" title="点赞" aria-label="点赞">♡</button><button id="favoriteButton" title="收藏" aria-label="收藏">☆</button><button id="commentFocus" title="评价" aria-label="评价">✎</button></div><div class="frame-stats" id="frameStats"></div><div class="hot-comments" id="hotComments"></div><form class="comment-form" id="commentForm"><input id="commentInput" maxlength="80" placeholder="写下你的评价" autocomplete="off" /><button aria-label="发送评论">发送</button></form></section><button id="mapOpen" class="map-open" title="地图" aria-label="地图">⌖</button><section class="map-panel" id="mapPanel"><canvas id="miniMapCanvas" width="132" height="132"></canvas><div class="map-legend"><span><i class="seen"></i>已看</span><span><i class="unseen"></i>未看</span></div></section><section class="personal-dock"><button id="homeToggle" class="home-toggle" title="个人展区" aria-label="个人展区">⌂</button><div class="personal-nav" id="personalNav"><button id="publicGallery">公共空间</button><button id="favoritesGallery">我的收藏</button><button id="publishedGallery">我的发表</button></div></section><div class="toast" id="toast"></div><section class="login-overlay" id="loginOverlay"><form id="loginForm" class="login-card"><strong>进入话展</strong><span>输入邀请码开始浏览</span><input id="inviteInput" maxlength="24" placeholder="邀请码" autocomplete="off" /><button>进入</button></form></section><section class="publish-modal" id="publishModal"><form id="publishForm" class="publish-card"><button type="button" id="publishClose" aria-label="关闭">×</button><strong>发表话框</strong><textarea id="publishText" maxlength="68" placeholder="写下一句不超过68字的金句"></textarea><div><span id="publishCount">0/68</span><button>发表</button></div></form></section><div class="fatal" id="fatal"></div></main>';

window.addEventListener('error', (event) => showFatalError(event.message));
window.addEventListener('unhandledrejection', (event) => showFatalError(event.reason?.message || String(event.reason)));

const state = {
  mode: 'walking',
  activeQuote: null,
  suppressedQuoteId: null,
  viewed: new Set(persisted.viewed || []),
  liked: new Set(persisted.liked || []),
  favorites: new Set(persisted.favorites || []),
  userComments: persisted.userComments || {},
  user: activeUser,
  frameMeshes: [],
  blockers: [],
  bounds: { minX: -16, maxX: 16, minZ: -78, maxZ: 78 }
};

const canvas = document.querySelector('#gallery');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = false;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#b8bbb1');
scene.fog = new THREE.Fog('#b8bbb1', 42, 120);

const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 180);
camera.position.set(0, EYE_HEIGHT, 68);
camera.rotation.order = 'YXZ';
camera.rotation.y = Math.PI;

scene.add(new THREE.HemisphereLight('#fff8e7', '#56606a', 2.2));
const sun = new THREE.DirectionalLight('#fff1d2', 1.5);
sun.position.set(-5, 9, 12);
scene.add(sun);

const materials = {
  floor: new THREE.MeshStandardMaterial({ color: '#969a91', roughness: 0.64 }),
  wall: new THREE.MeshStandardMaterial({ color: '#efe4cf', roughness: 0.82 }),
  partition: new THREE.MeshStandardMaterial({ color: '#ddd2bf', roughness: 0.78 }),
  accent: new THREE.MeshStandardMaterial({ color: '#333a35', roughness: 0.58 }),
  path: new THREE.MeshBasicMaterial({ color: '#6d746d', transparent: true, opacity: 0.28 })
};

function createQuoteRecords(slots) {
  const chosenSlots = selectSlotsForQuoteCount(slots, quoteItems.length);
  return quoteItems.map((item, index) => {
    const slot = chosenSlots[index % chosenSlots.length];
    const id = item.id;
    return {
      id,
      content: item.content,
      author: item.author,
      position: slot.position,
      rotation: slot.rotation,
      district: slot.district,
      moderationStatus: 'approved',
      likes: (item.likes || 18) + ((index * 7) % 96),
      favorites: (item.favorites || 6) + ((index * 5) % 55),
      comments: [...(state.userComments[id] || []), ...hotCommentPool.slice(index % hotCommentPool.length).concat(hotCommentPool.slice(0, index % hotCommentPool.length)).slice(0, 3).map((text, commentIndex) => makeMockComment(text, index + commentIndex))],
      viewed: state.viewed.has(id),
      color: palette[index % palette.length],
      builtIn: item.builtIn
    };
  });
}

function selectSlotsForQuoteCount(slots, count) {
  if (slots.length <= count) return slots;
  const selected = [];
  const used = new Set();
  for (let i = 0; i < count; i++) {
    let index = Math.floor((i * slots.length) / count);
    while (used.has(index)) index = (index + 1) % slots.length;
    used.add(index);
    selected.push(slots[index]);
  }
  return selected;
}

function generateExhibitionSpace() {
  const districts = createDistrictPlan(quoteItems.length);
  const slots = [];
  const bounds = calculateBounds(districts);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(bounds.maxX - bounds.minX + 5, bounds.maxZ - bounds.minZ + 5), materials.floor);
  floor.position.set((bounds.minX + bounds.maxX) / 2, 0, (bounds.minZ + bounds.maxZ) / 2);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  for (const district of districts) addDistrict(district, slots);
  addConnectorGalleries(districts, slots);
  addColumns(districts);
  addLights(districts);
  state.bounds = { minX: bounds.minX - 2.6, maxX: bounds.maxX + 2.6, minZ: bounds.minZ - 2.6, maxZ: bounds.maxZ + 2.6 };
  const first = districts[0];
  camera.position.set(first.centerX, EYE_HEIGHT, first.centerZ + first.depth / 2 - 4.5);
  camera.rotation.y = Math.PI;
  return { districts, slots };
}

function createDistrictPlan(quoteCount) {
  const personalMode = currentGalleryMode !== 'public';
  const unitLibrary = personalMode
    ? [
        { kind: 'pocket', capacity: 4, width: 14.5, depth: 12.5 },
        { kind: 'study', capacity: 6, width: 16.5, depth: 13.5 },
        { kind: 'salon', capacity: 8, width: 18, depth: 14.5 },
        { kind: 'long-room', capacity: 7, width: 15.5, depth: 17 }
      ]
    : [
        { kind: 'pocket', capacity: 5, width: 16, depth: 13.5 },
        { kind: 'small-wide', capacity: 6, width: 18.5, depth: 13.5 },
        { kind: 'small-deep', capacity: 7, width: 16.5, depth: 16.5 },
        { kind: 'salon', capacity: 8, width: 19, depth: 15 },
        { kind: 'gallery', capacity: 9, width: 21, depth: 15.5 },
        { kind: 'long-gallery', capacity: 10, width: 18.5, depth: 19 },
        { kind: 'wide-gallery', capacity: 11, width: 23, depth: 16 },
        { kind: 'grand', capacity: 12, width: 24.5, depth: 18 },
        { kind: 'open-hall', capacity: 13, width: 25, depth: 19 },
        { kind: 'arcade', capacity: 14, width: 22, depth: 21 }
      ];
  const xPattern = personalMode ? [-2, 3.5, -3, 2.5, 0] : [-2, 4.5, -4, 3, -1, 5.5, -3.5, 2.5, 0.5, -5];
  const districts = [];
  let remaining = Math.max(quoteCount, 1);
  let centerZ = 0;
  let index = 0;
  while (remaining > 0) {
    const unit = unitLibrary[pickUnitIndex(index, remaining, unitLibrary.length)];
    const width = unit.width + seededJitter(index, 1.2);
    const depth = unit.depth + seededJitter(index + 17, 1.0);
    districts.push({
      id: 'zone-' + String(index + 1).padStart(2, '0'),
      name: unit.kind + ' 展区',
      centerX: xPattern[index % xPattern.length] + seededJitter(index + 7, 1.0),
      centerZ,
      width,
      depth,
      capacity: unit.capacity,
      kind: unit.kind
    });
    remaining -= unit.capacity;
    const next = unitLibrary[pickUnitIndex(index + 1, Math.max(remaining, 1), unitLibrary.length)];
    centerZ -= (depth / 2 + next.depth / 2 + (personalMode ? 6.4 : 7.6));
    index += 1;
  }
  const offset = districts.length ? (districts[0].centerZ + districts[districts.length - 1].centerZ) / 2 : 0;
  districts.forEach((district) => { district.centerZ -= offset; });
  return districts;
}

function pickUnitIndex(index, remaining, length) {
  return Math.abs((index * 7 + remaining * 3 + Math.floor(Math.sin(index + remaining) * 1000))) % length;
}

function seededJitter(seed, amount) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return (value - Math.floor(value) - 0.5) * amount;
}

function calculateBounds(districts) {
  const bounds = { minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity };
  for (const d of districts) {
    bounds.minX = Math.min(bounds.minX, d.centerX - d.width / 2 - 3);
    bounds.maxX = Math.max(bounds.maxX, d.centerX + d.width / 2 + 3);
    bounds.minZ = Math.min(bounds.minZ, d.centerZ - d.depth / 2 - 3);
    bounds.maxZ = Math.max(bounds.maxZ, d.centerZ + d.depth / 2 + 3);
  }
  return bounds;
}

function addDoorWall(width, centerX, z) {
  const doorWidth = 7.4;
  const segmentWidth = (width - doorWidth) / 2;
  if (segmentWidth < 3.2) return;
  const offset = doorWidth / 2 + segmentWidth / 2;
  addWall(segmentWidth, 4.2, 0.3, [centerX - offset, 2.1, z], 0, materials.wall);
  addWall(segmentWidth, 4.2, 0.3, [centerX + offset, 2.1, z], 0, materials.wall);
}

function addDistrict(district, slots) {
  const { width, depth, centerX, centerZ, id, capacity } = district;
  const halfW = width / 2;
  const halfD = depth / 2;
  addDoorWall(width, centerX, centerZ - halfD);
  addDoorWall(width, centerX, centerZ + halfD);
  addWall(0.3, 4.2, depth, [centerX - halfW, 2.1, centerZ], 0, materials.wall);
  addWall(0.3, 4.2, depth, [centerX + halfW, 2.1, centerZ], 0, materials.wall);
  addPathBand(centerX, centerZ, width - 3.4, depth - 3.4);

  const roomSlots = [];
  addSlotsAlongVerticalSide(roomSlots, id, centerX - halfW + FRAME_SURFACE_OFFSET, centerZ, depth, Math.PI / 2, Math.ceil(capacity / 4));
  addSlotsAlongVerticalSide(roomSlots, id, centerX + halfW - FRAME_SURFACE_OFFSET, centerZ, depth, -Math.PI / 2, Math.ceil(capacity / 4));
  addSlotsAlongHorizontalSegment(roomSlots, id, centerX, centerZ - halfD + FRAME_SURFACE_OFFSET, width, 0, Math.ceil(capacity / 4));
  addSlotsAlongHorizontalSegment(roomSlots, id, centerX, centerZ + halfD - FRAME_SURFACE_OFFSET, width, Math.PI, Math.ceil(capacity / 4));

  for (const slot of roomSlots) {
    if (slots.filter((item) => item.district === id).length >= capacity) break;
    slots.push(slot);
  }
}

function addSlotsAlongVerticalSide(target, district, x, centerZ, depth, rotationY, desired) {
  const usable = depth - FRAME_EDGE_CLEARANCE * 2;
  if (usable < 4.8 || desired <= 0) return;
  const count = Math.max(1, Math.min(desired, Math.floor(usable / 5.8) + 1));
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const z = centerZ - usable / 2 + t * usable;
    target.push({ district, position: [x, 2.16, z], rotation: [0, rotationY, 0] });
  }
}

function addSlotsAlongHorizontalSegment(target, district, centerX, z, width, rotationY, desired) {
  const doorHalfWidth = 3.7;
  const frameHalfWidth = 1.45;
  const edgeClear = FRAME_EDGE_CLEARANCE;
  const leftStart = centerX - width / 2 + edgeClear;
  const leftEnd = centerX - doorHalfWidth - frameHalfWidth;
  const rightStart = centerX + doorHalfWidth + frameHalfWidth;
  const rightEnd = centerX + width / 2 - edgeClear;
  const segments = [[leftStart, leftEnd], [rightStart, rightEnd]].filter(([a, b]) => b - a >= 2.8);
  if (!segments.length || desired <= 0) return;
  const perSegment = Math.max(1, Math.ceil(desired / segments.length));
  for (const [a, b] of segments) {
    const count = Math.min(perSegment, Math.max(1, Math.floor((b - a) / 5.8) + 1));
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const x = a + t * (b - a);
      target.push({ district, position: [x, 2.16, z], rotation: [0, rotationY, 0] });
    }
  }
}

function addConnectorGalleries(districts, slots) {
  for (let i = 0; i < districts.length - 1; i++) {
    const a = districts[i];
    const b = districts[i + 1];
    const z1 = a.centerZ - a.depth / 2;
    const z2 = b.centerZ + b.depth / 2;
    const centerZ = (z1 + z2) / 2;
    const length = Math.abs(z1 - z2);
    const centerX = (a.centerX + b.centerX) / 2;
    addCorridorSegment(centerX, centerZ, length, slots, 'connector-' + i);
  }
}

function addCorridorSegment(centerX, centerZ, length, slots, id) {
  if (length < 5.5) return;
  const corridorWidth = 7.2;
  const wallThickness = 0.24;
  addPathBand(centerX, centerZ, corridorWidth, length + 1.8);
  addWall(wallThickness, 3.1, length, [centerX - corridorWidth / 2, 1.55, centerZ], 0, materials.partition);
  addWall(wallThickness, 3.1, length, [centerX + corridorWidth / 2, 1.55, centerZ], 0, materials.partition);
  addSlotsOnVerticalWall(slots, id, centerX - corridorWidth / 2 + FRAME_SURFACE_OFFSET, centerZ, length, Math.PI / 2);
  addSlotsOnVerticalWall(slots, id, centerX + corridorWidth / 2 - FRAME_SURFACE_OFFSET, centerZ, length, -Math.PI / 2);
}

function addSlotsOnVerticalWall(slots, district, x, centerZ, length, rotationY) {
  const usable = length - FRAME_EDGE_CLEARANCE * 2;
  if (usable < 5.6) return;
  const count = Math.max(1, Math.floor(usable / 6.8));
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const z = centerZ - usable / 2 + t * usable;
    slots.push({ district, position: [x, 2.12, z], rotation: [0, rotationY, 0] });
  }
}

function addSlotsOnHorizontalWall(slots, district, centerX, z, length, rotationY) {
  const usable = length - FRAME_EDGE_CLEARANCE * 2;
  if (usable < 5.6) return;
  const count = Math.max(1, Math.floor(usable / 6.8));
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = centerX - usable / 2 + t * usable;
    slots.push({ district, position: [x, 2.12, z], rotation: [0, rotationY, 0] });
  }
}

function addColumns(districts) {
  for (let i = 0; i < districts.length; i++) {
    if (i % 2 !== 0) continue;
    const district = districts[i];
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.9, 20), materials.accent);
    column.position.set(district.centerX + Math.min(6.2, district.width / 2 - 3.8), 1.45, district.centerZ);
    scene.add(column);
    state.blockers.push({ x: column.position.x, z: column.position.z, w: 0.7, d: 0.7 });
  }
}

function addLights(districts) {
  for (const district of districts) {
    const light = new THREE.PointLight('#ffd9a3', 1.05, 17, 1.9);
    light.position.set(district.centerX, 4.1, district.centerZ);
    scene.add(light);
  }
}

function addPathBand(x, z, w, d) {
  const band = new THREE.Mesh(new THREE.PlaneGeometry(w, d), materials.path);
  band.position.set(x, 0.012, z);
  band.rotation.x = -Math.PI / 2;
  scene.add(band);
}

function addWall(width, height, depth, position, rotationY = 0, material = materials.wall) {
  const wall = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  wall.position.set(...position);
  wall.rotation.y = rotationY;
  scene.add(wall);
  state.blockers.push({ x: position[0], z: position[2], w: rotationY ? depth : width, d: rotationY ? width : depth });
  return wall;
}

const generated = generateExhibitionSpace();
const quotes = createQuoteRecords(generated.slots);
quotes.forEach(addQuoteFrame);

function createTextTexture(quote) {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 400;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8efe1';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = quote.color;
  ctx.fillRect(0, 0, c.width, 30);
  ctx.fillRect(0, c.height - 30, c.width, 30);
  ctx.strokeStyle = '#262521';
  ctx.lineWidth = 10;
  ctx.strokeRect(26, 26, c.width - 52, c.height - 52);
  ctx.strokeStyle = '#bfa66f';
  ctx.lineWidth = 5;
  ctx.strokeRect(44, 44, c.width - 88, c.height - 88);
  ctx.fillStyle = '#1f211f';
  ctx.font = '700 34px Songti SC, Noto Serif SC, serif';
  ctx.textAlign = 'center';
  wrapCanvasText(ctx, quote.content, c.width / 2, 148, 480, 48);
  ctx.font = '400 20px sans-serif';
  ctx.fillStyle = '#6d6256';
  ctx.fillText(quote.author, c.width / 2, 326);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  texture.generateMipmaps = false;
  return texture;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = '';
  const lines = [];
  for (const char of text) {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = char; } else line = test;
  }
  lines.push(line);
  const offset = ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((value, index) => ctx.fillText(value, x, y - offset + index * lineHeight));
}

function addQuoteFrame(quote) {
  const group = new THREE.Group();
  group.position.set(...quote.position);
  group.rotation.set(...quote.rotation);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.78, 0.16), new THREE.MeshStandardMaterial({ color: '#2b2925', roughness: 0.42, metalness: 0.08 }));
  group.add(frame);
  const artMaterial = new THREE.MeshBasicMaterial({ map: createTextTexture(quote), transparent: false });
  const art = new THREE.Mesh(new THREE.PlaneGeometry(2.18, 1.38), artMaterial);
  art.position.z = 0.16;
  art.renderOrder = 2;
  group.add(art);
  group.userData.quote = quote;
  group.userData.art = art;
  scene.add(group);
  state.frameMeshes.push(group);
}

const keys = new Set();
let dragging = false;
const clock = new THREE.Clock();
const reusableScale = new THREE.Vector3(1, 1, 1);
let mapTick = 0;
const nearby = document.querySelector('#nearby');
const framePanel = document.querySelector('#framePanel');
const framePanelTitle = document.querySelector('#framePanelTitle');
const closePanel = document.querySelector('#closePanel');
const likeButton = document.querySelector('#likeButton');
const favoriteButton = document.querySelector('#favoriteButton');
const commentFocus = document.querySelector('#commentFocus');
const frameStats = document.querySelector('#frameStats');
const hotComments = document.querySelector('#hotComments');
const commentForm = document.querySelector('#commentForm');
const commentInput = document.querySelector('#commentInput');
const toast = document.querySelector('#toast');
const mapCanvas = document.querySelector('#miniMapCanvas');
const mapCtx = mapCanvas.getContext('2d');
const loginOverlay = document.querySelector('#loginOverlay');
const loginForm = document.querySelector('#loginForm');
const inviteInput = document.querySelector('#inviteInput');
const userName = document.querySelector('#userName');
const logoutButton = document.querySelector('#logoutButton');
const publishOpen = document.querySelector('#publishOpen');
const publishModal = document.querySelector('#publishModal');
const publishForm = document.querySelector('#publishForm');
const publishText = document.querySelector('#publishText');
const publishCount = document.querySelector('#publishCount');
const publishClose = document.querySelector('#publishClose');
const movementGuide = document.querySelector('#movementGuide');
const publicGallery = document.querySelector('#publicGallery');
const favoritesGallery = document.querySelector('#favoritesGallery');
const publishedGallery = document.querySelector('#publishedGallery');
const mapPanel = document.querySelector('#mapPanel');
const mapOpen = document.querySelector('#mapOpen');
const homeToggle = document.querySelector('#homeToggle');
const personalNav = document.querySelector('#personalNav');
restoreLastPosition();
setTimeout(() => movementGuide?.classList.add('hidden'), 10000);
publicGallery?.classList.toggle('selected', currentGalleryMode === 'public');
favoritesGallery?.classList.toggle('selected', currentGalleryMode === 'favorites');
publishedGallery?.classList.toggle('selected', currentGalleryMode === 'published');
userName.textContent = activeUser ? activeUser : '未登录';
loginOverlay.classList.toggle('visible', !activeUser);
if (!activeUser) setMode('login');
else setMode('walking');

canvas.addEventListener('pointerdown', () => { collapseTransientPanels(); if (state.mode !== 'commenting' && state.mode !== 'login') dragging = true; });
window.addEventListener('pointerup', () => { dragging = false; });
window.addEventListener('pointermove', (event) => {
  if (!dragging || state.mode === 'commenting') return;
  rotateCamera(event.movementX * 0.003, event.movementY * 0.003);
});
window.addEventListener('keydown', (event) => {
  if (state.mode === 'login') return;
  if (state.mode === 'commenting' && event.key === 'Escape') { commentInput.blur(); setMode(state.activeQuote ? 'nearFrame' : 'walking'); return; }
  keys.add(event.code);
  if (['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.code)) collapseTransientPanels();
});
window.addEventListener('keyup', (event) => keys.delete(event.code));
window.addEventListener('blur', () => keys.clear());
window.addEventListener('focus', () => { if (state.mode !== 'login' && state.mode !== 'commenting') setMode('walking'); });
closePanel.addEventListener('click', () => suppressActivePanel());
likeButton.addEventListener('click', () => toggleLike());
favoriteButton.addEventListener('click', () => toggleFavorite());
commentFocus.addEventListener('click', () => {
  framePanel.classList.add('commenting');
  setMode('commenting');
  commentInput.focus();
});
commentInput.addEventListener('blur', () => {
  setMode(state.activeQuote ? 'nearFrame' : 'walking');
});
loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const invite = inviteInput.value.trim();
  if (!invite) return;
  localStorage.setItem(CURRENT_USER_KEY, invite);
  if (!localStorage.getItem(userStorageKey(invite))) localStorage.setItem(userStorageKey(invite), JSON.stringify({ viewed: [], liked: [], favorites: [], userComments: {}, showHotComments: true }));
  location.reload();
});
logoutButton.addEventListener('click', () => { saveLastPosition(); localStorage.removeItem(CURRENT_USER_KEY); location.reload(); });
publishOpen.addEventListener('click', () => { if (!activeUser) { loginOverlay.classList.add('visible'); setMode('login'); return; } publishModal.classList.add('visible'); publishText.focus(); });
publishClose.addEventListener('click', () => publishModal.classList.remove('visible'));
publishText.addEventListener('input', () => { publishCount.textContent = publishText.value.length + '/68'; });
publishForm.addEventListener('submit', (event) => {
  event.preventDefault();
  publishQuote();
});
publicGallery.addEventListener('click', () => switchPersonalGallery('public'));
favoritesGallery.addEventListener('click', () => switchPersonalGallery('favorites'));
publishedGallery.addEventListener('click', () => switchPersonalGallery('published'));
mapPanel.addEventListener('click', () => { mapPanel.classList.add('collapsed'); mapOpen.classList.add('visible'); });
mapOpen.addEventListener('click', () => { mapPanel.classList.remove('collapsed'); mapOpen.classList.remove('visible'); });
homeToggle.addEventListener('click', () => { personalNav.classList.add('open'); homeToggle.classList.add('hidden'); });
function switchPersonalGallery(mode) {
  if (!activeUser) { loginOverlay.classList.add('visible'); setMode('login'); return; }
  if (mode !== 'public') {
    const items = quoteItemsForMode(mode);
    if (!items.length) { showToast(mode === 'favorites' ? '还没有收藏的话框' : '还没有发表的话框'); return; }
  }
  keys.clear();
  dragging = false;
  setMode('walking');
  localStorage.setItem('quoteGallerySpaceMode', mode);
  if (currentGalleryMode === 'public') saveLastPosition();
  location.reload();
}
hotComments.addEventListener('click', (event) => {
  const item = event.target.closest('.comment-item');
  if (item) item.classList.toggle('expanded');
});
commentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const quote = state.activeQuote?.userData.quote;
  const value = commentInput.value.trim();
  if (!quote || !value) return;
  const comment = { user: activeUser || '邀请码用户', time: '刚刚', text: value };
  state.userComments[quote.id] = [...(state.userComments[quote.id] || []), comment].slice(-3);
  commentInput.value = '';
  framePanel.classList.remove('commenting');
  quote.comments = [comment, ...quote.comments].slice(0, 4);
  saveState();
  renderFramePanel();
  showToast('评价已保存');
});

function collapseTransientPanels() {
  personalNav?.classList.remove('open');
  homeToggle?.classList.remove('hidden');
}

function setMode(next) {
  if (state.mode === next) return;
  state.mode = next;
  document.body.dataset.mode = next;
}

function suppressActivePanel() {
  if (state.activeQuote) state.suppressedQuoteId = state.activeQuote.userData.quote.id;
  hidePanel();
}

function toggleLike() {
  const quote = state.activeQuote?.userData.quote;
  if (!quote) return;
  if (state.liked.has(quote.id)) { state.liked.delete(quote.id); quote.likes -= 1; }
  else { state.liked.add(quote.id); quote.likes += 1; }
  saveState();
  renderFramePanel();
}

function toggleFavorite() {
  const quote = state.activeQuote?.userData.quote;
  if (!quote) return;
  if (state.favorites.has(quote.id)) { state.favorites.delete(quote.id); quote.favorites -= 1; showToast('已取消收藏'); }
  else { state.favorites.add(quote.id); quote.favorites += 1; showToast('已收藏'); }
  saveState();
  renderFramePanel();
}

function markViewed(quote, mesh) {
  if (state.viewed.has(quote.id)) return;
  state.viewed.add(quote.id);
  quote.viewed = true;
  saveState();
}



function publishQuote() {
  if (!activeUser) {
    publishModal.classList.remove('visible');
    loginOverlay.classList.add('visible');
    setMode('login');
    return;
  }
  const content = publishText.value.trim();
  if (!content) return;
  if (content.length > 68) { showToast('不能超过68字'); return; }
  const id = 'user-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  appData.publishedQuotes.push({
    id,
    content,
    author: activeUser,
    createdBy: activeUser,
    createdAt: new Date().toISOString(),
    likes: 0,
    favorites: 0
  });
  appData.version = (appData.version || 0) + 1;
  appData.latestPublishedId = id;
  saveAppData();
  const current = readUserData();
  localStorage.setItem(userStorageKey(), JSON.stringify({ ...current, focusQuoteId: id, knownPublicVersion: appData.version }));
  localStorage.setItem('quoteGallerySpaceMode', 'public');
  publishText.value = '';
  publishCount.textContent = '0/68';
  publishModal.classList.remove('visible');
  location.reload();
}

function focusRequestedQuote() {
  const focusId = persisted.focusQuoteId;
  if (!focusId) return false;
  const mesh = state.frameMeshes.find((item) => item.userData.quote.id === focusId);
  if (!mesh) return false;
  moveCameraToFrame(mesh);
  const current = readUserData();
  delete current.focusQuoteId;
  localStorage.setItem(userStorageKey(), JSON.stringify(current));
  showToast('已定位到你新发表的话框');
  return true;
}

function moveCameraToFrame(mesh) {
  const normal = new THREE.Vector3(0, 0, 1).applyEuler(mesh.rotation).normalize();
  camera.position.copy(mesh.position).addScaledVector(normal, 3.0);
  camera.position.y = EYE_HEIGHT;
  camera.lookAt(mesh.position.x, EYE_HEIGHT, mesh.position.z);
}

function restoreLastPosition() {
  if (!activeUser) return;
  if (focusRequestedQuote()) return;
  if (currentGalleryMode !== 'public') return;
  const pos = persisted.lastPosition;
  if (!pos) return;
  camera.position.set(pos.x || camera.position.x, pos.y || EYE_HEIGHT, pos.z || camera.position.z);
  camera.rotation.x = pos.rx || 0;
  camera.rotation.y = pos.ry || camera.rotation.y;
}

function saveState() {
  if (!activeUser) return;
  const previous = readUserData();
  localStorage.setItem(userStorageKey(), JSON.stringify({ ...previous, viewed: [...state.viewed], liked: [...state.liked], favorites: [...state.favorites], userComments: state.userComments, lastPosition: previous.lastPosition }));
}
function saveLastPosition() {
  if (!activeUser) return;
  const previous = readUserData();
  localStorage.setItem(userStorageKey(), JSON.stringify({ ...previous, viewed: [...state.viewed], liked: [...state.liked], favorites: [...state.favorites], userComments: state.userComments, lastPosition: { x: camera.position.x, y: camera.position.y, z: camera.position.z, rx: camera.rotation.x, ry: camera.rotation.y } }));
}

function renderFramePanel() {
  const quote = state.activeQuote?.userData.quote;
  if (!quote) return;
  framePanelTitle.textContent = '互动';
  likeButton.classList.toggle('selected', state.liked.has(quote.id));
  favoriteButton.classList.toggle('selected', state.favorites.has(quote.id));
  likeButton.textContent = state.liked.has(quote.id) ? '♥' : '♡';
  favoriteButton.textContent = state.favorites.has(quote.id) ? '★' : '☆';
  commentFocus.textContent = '✎';
  frameStats.textContent = quote.likes + '赞 · ' + quote.favorites + '藏 · ' + quote.comments.length + '评';
  hotComments.innerHTML = quote.comments.slice(0, 3).map((item, index) => renderComment(normalizeComment(item, index))).join('');
}

function showPanel(mesh) {
  const quote = mesh.userData.quote;
  if (state.suppressedQuoteId === quote.id) return;
  const isSameQuote = state.activeQuote === mesh && framePanel.classList.contains('visible');
  state.activeQuote = mesh;
  markViewed(quote, mesh);
  if (!isSameQuote) renderFramePanel();
  framePanel.classList.add('visible');
  nearby.classList.remove('visible');
  setMode(document.activeElement === commentInput ? 'commenting' : 'nearFrame');
}

function hidePanel() {
  framePanel.classList.remove('visible', 'commenting');
  if (state.mode !== 'commenting') setMode('walking');
}

function renderComment(comment) {
  return '<p class="comment-item" title="点击展开评论"><span class="comment-meta">' + escapeHtml(comment.user) + ' · ' + escapeHtml(comment.time) + '</span><span class="comment-text">' + escapeHtml(comment.text) + '</span></p>';
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[char]); }
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('visible'), 1600);
}
function showFatalError(message) {
  const fatal = document.querySelector('#fatal');
  if (!fatal) return;
  fatal.textContent = '渲染错误：' + message;
  fatal.classList.add('visible');
}

function rotateCamera(dx, dy) {
  camera.rotation.y += dx;
  camera.rotation.x += dy;
  camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x, -1.22, 1.22);
}

function updateNearest() {
  if (state.activeQuote) {
    const activeDistance = camera.position.distanceTo(state.activeQuote.position);
    if (activeDistance < 3.6) {
      showPanel(state.activeQuote);
      return;
    }
    state.suppressedQuoteId = null;
    state.activeQuote = null;
    hidePanel();
  }
  let closest = null;
  let distance = Infinity;
  for (const object of state.frameMeshes) {
    const d = camera.position.distanceTo(object.position);
    if (d < distance) { distance = d; closest = object; }
  }
  if (closest && distance < 2.8) {
    showPanel(closest);
  } else {
    nearby.classList.toggle('visible', false);
  }
}

function blockedPosition(x, z) {
  const radius = 0.48;
  if (x < state.bounds.minX || x > state.bounds.maxX || z < state.bounds.minZ || z > state.bounds.maxZ) return true;
  return state.blockers.some((b) => Math.abs(x - b.x) < b.w / 2 + radius && Math.abs(z - b.z) < b.d / 2 + radius);
}
function tryMove(dx, dz) {
  const nx = camera.position.x + dx;
  const nz = camera.position.z + dz;
  if (!blockedPosition(nx, camera.position.z)) camera.position.x = nx;
  if (!blockedPosition(camera.position.x, nz)) camera.position.z = nz;
  camera.position.y = EYE_HEIGHT;
}
function moveCamera(delta) {
  if (state.mode === 'commenting' || state.mode === 'login') return;
  if (keys.has('ArrowLeft')) rotateCamera(2.2 * delta, 0);
  if (keys.has('ArrowRight')) rotateCamera(-2.2 * delta, 0);
  if (keys.has('ArrowUp')) rotateCamera(0, 1.7 * delta);
  if (keys.has('ArrowDown')) rotateCamera(0, -1.7 * delta);
  const forwardIntent = Number(keys.has('KeyW')) - Number(keys.has('KeyS'));
  const rightIntent = Number(keys.has('KeyD')) - Number(keys.has('KeyA'));
  if (!forwardIntent && !rightIntent) return;
  const speed = keys.has('ShiftLeft') ? 7.2 : 4.6;
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.y = 0;
  forward.normalize();
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
  tryMove((forward.x * forwardIntent + right.x * rightIntent) * speed * delta, (forward.z * forwardIntent + right.z * rightIntent) * speed * delta);
}

function drawMiniMap() {
  const w = mapCanvas.width;
  const h = mapCanvas.height;
  mapCtx.clearRect(0, 0, w, h);
  mapCtx.fillStyle = 'rgba(21,23,25,.72)';
  mapCtx.fillRect(0, 0, w, h);
  const range = 24;
  const scale = (w - 18) / (range * 2);
  const sx = (x) => w / 2 + (x - camera.position.x) * scale;
  const sz = (z) => h / 2 + (z - camera.position.z) * scale;
  mapCtx.save();
  mapCtx.beginPath();
  mapCtx.rect(8, 8, w - 16, h - 16);
  mapCtx.clip();
  mapCtx.strokeStyle = 'rgba(255,250,240,.2)';
  mapCtx.strokeRect(8, 8, w - 16, h - 16);
  mapCtx.strokeStyle = 'rgba(255,250,240,.16)';
  for (const b of state.blockers) {
    if (Math.abs(b.x - camera.position.x) > range + b.w || Math.abs(b.z - camera.position.z) > range + b.d) continue;
    const x = sx(b.x - b.w / 2);
    const y = sz(b.z - b.d / 2);
    mapCtx.strokeRect(x, y, b.w * scale, b.d * scale);
  }
  for (const mesh of state.frameMeshes) {
    if (Math.abs(mesh.position.x - camera.position.x) > range || Math.abs(mesh.position.z - camera.position.z) > range) continue;
    const quote = mesh.userData.quote;
    mapCtx.fillStyle = state.viewed.has(quote.id) ? '#83a58e' : '#f0d08c';
    mapCtx.beginPath();
    mapCtx.arc(sx(mesh.position.x), sz(mesh.position.z), state.activeQuote === mesh ? 4 : 2.4, 0, Math.PI * 2);
    mapCtx.fill();
  }
  mapCtx.restore();
  mapCtx.fillStyle = '#ffffff';
  mapCtx.beginPath();
  mapCtx.arc(w / 2, h / 2, 4, 0, Math.PI * 2);
  mapCtx.fill();
}

window.addEventListener('beforeunload', saveLastPosition);
setInterval(saveLastPosition, 5000);

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  moveCamera(delta);
  updateNearest();
  mapTick += 1;
  if (mapTick % 6 === 0) drawMiniMap();
  renderer.render(scene, camera);
}
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  drawMiniMap();
});
drawMiniMap();
animate();
