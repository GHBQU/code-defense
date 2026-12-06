/* ============================================================
   Code Defense · 代码防线
   用 CSP-J 语法造一座塔防。
   ============================================================ */
(() => {
  'use strict';

  const COLS = 9, ROWS = 5;
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------------- 数据：植物 = C++ 概念 ---------------- */
  const PLANTS = [
    {
      id: 'cout', name: 'cout <<', glyph: '<<', cost: 45, cd: 4, hp: 340,
      bg: '#dcf5c4', ac: '#4c9a1f', fg: '#244d00',
      kind: 'shooter', dmg: 24, rate: 1.25,
      kindLabel: '单体射手', stat: '24 伤害 / 1.25 秒', complexity: 'O(1)',
      desc: '基础输出流：稳定地对本行最近的 bug 发射。',
      code: [
        '// 基础输出：每次只处理一个目标',
        '#include <iostream>',
        'using namespace std;',
        '',
        'void shoot(int row) {',
        '    int dmg = 24;              // 伤害值',
        '    int target = nearestBug(row);',
        '    if (target != -1)',
        '        cout << "hit " << dmg << endl;',
        '}',
        '',
        'int main() {',
        '    while (true) {',
        '        shoot(0);              // 每 1.25 秒',
        '    }',
        '    return 0;',
        '}'
      ].join('\n')
    },
    {
      id: 'for', name: 'for 循环', glyph: 'for', cost: 100, cd: 8, hp: 320,
      bg: '#c9f0e4', ac: '#1e8f76', fg: '#06443a',
      kind: 'burst', dmg: 13, rate: 3.0,
      kindLabel: '三连发', stat: '13 × 3 伤害 / 3 秒', complexity: 'O(1) · 常数次',
      desc: '循环三次就是一串三连发：用 O(1) 的常数循环换爆发。',
      code: [
        '// 循环：把同一件事做 3 次',
        'for (int i = 0; i < 3; i++) {',
        '    shoot(target, 13);       // 连续三发',
        '    wait(0.09);              // 间隔 90ms',
        '}',
        '',
        '// 循环次数是常数，整体仍是 O(1)',
        'int shots = 3;',
        'while (shots--) {',
        '    shoot(target, 13);',
        '}'
      ].join('\n')
    },
    {
      id: 'vector', name: 'vector 墙', glyph: '[]', cost: 50, cd: 6, hp: 1400,
      bg: '#d8e3f0', ac: '#4a6d92', fg: '#1d3550',
      kind: 'wall', rate: 0,
      kindLabel: '肉盾', stat: '1400 血量 · 不攻击', complexity: 'O(1) 均摊',
      desc: '动态数组：容量大、扛得住，push_back 的扩容是均摊 O(1)。',
      code: [
        '// vector：容量就是血量',
        'vector<int> shield(1400, 1);',
        '',
        '// 继续追加元素时可能扩容：',
        '// 新容量 = 旧容量 * 2',
        'shield.push_back(1);',
        '',
        '// 单次扩容 O(n)，',
        '// 但 n 次 push_back 总共 O(n)，',
        '// 所以均摊下来是 O(1)。',
        'cout << shield.size() << endl;'
      ].join('\n')
    },
    {
      id: 'sort', name: 'sort 排序', glyph: 'sort', cost: 125, cd: 9, hp: 300,
      bg: '#e6dcfa', ac: '#7a5bd0', fg: '#38246b',
      kind: 'lowhp', dmg: 55, rate: 3.2,
      kindLabel: '优先弱目标', stat: '55 伤害 / 3.2 秒', complexity: 'O(n log n)',
      desc: '排序 + 贪心：永远先打剩余血量最少的 bug，收益最高。',
      code: [
        '// 排序 + 贪心：先解决最弱的',
        'bool cmp(int a, int b) {',
        '    return a < b;   // 按血量升序',
        '}',
        '',
        'sort(hp, hp + n, cmp);',
        'hp[0] -= 55;        // 补刀最弱的一只',
        '',
        '// 一次排序 O(n log n)，',
        '// 换来每次都能补刀。'
      ].join('\n')
    },
    {
      id: 'if', name: 'if 分支', glyph: 'if', cost: 150, cd: 8, hp: 300,
      bg: '#ffe6bd', ac: '#d99a2b', fg: '#5a3a00',
      kind: 'branch', dmg: 60, rate: 2.4,
      kindLabel: '条件暴击', stat: '60 / 18 伤害 · 2.4 秒', complexity: 'O(1)',
      desc: '条件分支：目标血量高于 50% 时触发暴击，否则普通伤害。',
      code: [
        '// 分支：不同情况不同处理',
        'int damage(int hp, int maxHp) {',
        '    if (hp * 2 > maxHp)',
        '        return 60;      // 满血暴击',
        '    else',
        '        return 18;      // 残血补刀',
        '}',
        '',
        'bug.hp -= damage(bug.hp, bug.maxHp);'
      ].join('\n')
    },
    {
      id: 'bfs', name: 'BFS 广搜', glyph: 'BFS', cost: 175, cd: 12, hp: 280,
      bg: '#cdeefb', ac: '#2b93c4', fg: '#053c53',
      kind: 'aoe', dmg: 30, rate: 5.5,
      kindLabel: '范围减速', stat: '3×3 内 30 伤害 + 减速', complexity: 'O(n + m)',
      desc: '广度优先搜索：以自己为起点向外扩散，命中 3×3 范围并减速。',
      code: [
        '// BFS：一层层向外扩散',
        'queue<pair<int,int> > q;',
        'q.push(make_pair(r, c));',
        'vis[r][c] = true;',
        '',
        'while (!q.empty()) {',
        '    pair<int,int> cur = q.front();',
        '    q.pop();',
        '    int x = cur.first, y = cur.second;',
        '    damageArea(x, y, 30);   // 3×3',
        '    slowArea(x, y, 0.45);   // 减速 45%',
        '}'
      ].join('\n')
    },
    {
      id: 'll', name: 'long long', glyph: 'll', cost: 300, cd: 15, hp: 280,
      bg: '#ffd6cc', ac: '#e05a3a', fg: '#5c1d0c',
      kind: 'cannon', dmg: 110, rate: 4.8,
      kindLabel: '重炮 AOE', stat: '110 伤害 / 4.8 秒', complexity: 'O(1)',
      desc: '大整数：int 会溢出，换 long long 才装得下这一炮的威力。',
      code: [
        '// 溢出警告：int 最大约 2.1e9',
        'int bad  = 100000 * 100000;   // 溢出！',
        '',
        '// 改用 64 位整数',
        'long long good = 1LL * 100000 * 100000;',
        '',
        '// 一发重炮，范围伤害',
        'for (int i = 0; i < n; i++) {',
        '    if (near(bug[i], target))',
        '        bug[i].hp -= 110LL;',
        '}'
      ].join('\n')
    },
    {
      id: 'del', name: 'delete[]', glyph: 'del', cost: 175, cd: 18, hp: 1,
      bg: '#ffd2d2', ac: '#c62828', fg: '#4a0000',
      kind: 'bomb', dmg: 260, rate: 0.5,
      kindLabel: '一次性爆破', stat: '3×3 内 260 伤害', complexity: 'O(n)',
      desc: '释放内存：一次性炸掉周围 3×3 的虫子，然后自己也被回收。',
      code: [
        '// 一次性爆破，然后释放',
        'int *block = new int[260];',
        '',
        'for (int i = 0; i < cnt; i++) {',
        '    if (near(bug[i]))',
        '        bug[i].hp -= 260;  // 全部清掉',
        '}',
        '',
        'delete[] block;           // 自己也被回收',
        'block = nullptr;'
      ].join('\n')
    },
    {
      id: 'new', name: 'new 运算符', glyph: 'new', cost: 45, cd: 6, hp: 300,
      bg: '#fff0c2', ac: '#c99a00', fg: '#423000',
      kind: 'producer', rate: 6.0, gain: 40,
      kindLabel: '资源生产', stat: '+40 内存 / 6 秒', complexity: 'O(1)',
      desc: '申请内存：每 6 秒产出 40 内存，是整局的经济基础。',
      code: [
        '// 申请内存，持续产出',
        'while (true) {',
        '    int *p = new int(40);',
        '    memory += *p;         // +40',
        '',
        '    // 记得配对释放，',
        '    // 否则就是内存泄漏。',
        '    delete p;',
        '    p = nullptr;',
        '    sleep(6.0);',
        '}'
      ].join('\n')
    }
  ];

  /* 深色模式的低饱和配色：bg / accent / glyph */
  const PLANT_DARK = {
    cout: ['#2b4a19', '#7ad14f', '#dcf7c6'],
    'for': ['#123f38', '#3fd6b4', '#bdf7e8'],
    vector: ['#24384d', '#7fa9cf', '#d8e8f7'],
    sort: ['#33285a', '#b49ae8', '#e6dcff'],
    'if': ['#4a3413', '#e0ae4a', '#ffe4b4'],
    bfs: ['#123744', '#52c1e8', '#c8eefc'],
    ll: ['#4a231a', '#ff8f6b', '#ffdcd0'],
    del: ['#4a1a1a', '#ff8a80', '#ffd8d5'],
    new: ['#463a10', '#e5c05a', '#fff2c8']
  };
  PLANTS.forEach(p => {
    const d = PLANT_DARK[p.id];
    if (d) [p.bgD, p.acD, p.fgD] = d;
  });

  /* ---------------- 数据：虫子 ---------------- */  const BUGS = {
    warning: { name: '警告 Warning', body: '#ffcf66', head: '#ffe9b5', leg: '#a9751f', mark: '!', hp: 120, speed: 0.30, dps: 12, dmg: 3, score: 10, w: 9.0 },
    seg: { name: '段错误 SegFault', body: '#ff8a65', head: '#ffb59b', leg: '#a84327', mark: 'S', hp: 230, speed: 0.28, dps: 20, dmg: 4, score: 18, w: 9.4 },
    loop: { name: '死循环 InfiniteLoop', body: '#8fd6ff', head: '#c2eaff', leg: '#32759c', mark: '∞', hp: 160, speed: 0.50, dps: 16, dmg: 3, score: 16, w: 8.8 },
    leak: { name: '内存泄漏 MemLeak', body: '#b39ddb', head: '#d3c4ee', leg: '#5f4088', mark: 'M', hp: 560, speed: 0.21, dps: 24, dmg: 6, score: 30, w: 10.2 },
    boss: { name: '运行时错误 RuntimeError', body: '#ef5350', head: '#ff8a80', leg: '#7e1a1a', mark: 'B', hp: 3000, speed: 0.15, dps: 60, dmg: 15, score: 240, w: 15.5 }
  };

  /* ---------------- 数据：波次 ---------------- */
  const WAVES = [
    { name: '编译警告', bugs: [['warning', 3]], gap: 3.6 },
    { name: '空指针来袭', bugs: [['warning', 4], ['seg', 2]], gap: 3.0 },
    { name: '死循环', bugs: [['seg', 4], ['loop', 2]], gap: 2.8 },
    { name: '越界访问', bugs: [['loop', 4], ['warning', 4], ['seg', 2]], gap: 2.5 },
    { name: '内存泄漏', bugs: [['leak', 2], ['seg', 4]], gap: 2.4 },
    { name: '栈溢出', bugs: [['seg', 6], ['loop', 4]], gap: 2.2 },
    { name: '未定义行为', bugs: [['leak', 3], ['warning', 5], ['loop', 4]], gap: 2.1 },
    { name: '段错误风暴', bugs: [['seg', 7], ['loop', 5]], gap: 2.0 },
    { name: '内存战争', bugs: [['leak', 4], ['seg', 6], ['warning', 6]], gap: 1.9 },
    { name: '运行时错误 · BOSS', bugs: [['boss', 1], ['leak', 3], ['loop', 5], ['seg', 5]], gap: 1.8 }
  ];

  /* ---------------- 数据：CSP-J 测验 ---------------- */
  const QUIZZES = [
    {
      q: '执行 <code>int a[10];</code> 之后，再写 <code>a[10] = 1;</code> 会发生什么？',
      opts: ['数组自动扩容到 11', '正常赋值，没有影响', '下标越界，属于未定义行为', '编译阶段直接报错'],
      answer: 2,
      why: '数组下标范围是 0..9，<code>a[10]</code> 越界。C++ 不会检查边界，行为未定义——比赛里最常见的 RE / 莫名 WA 来源。'
    },
    {
      q: '对 n 个整数做冒泡排序，最坏情况下的时间复杂度是？',
      opts: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
      answer: 2,
      why: '冒泡排序要比较约 n(n−1)/2 次，最坏 O(n²)。想更快就用 <code>sort()</code>，O(n log n)。'
    },
    {
      q: '不断对 <code>vector&lt;int&gt; v;</code> 执行 <code>v.push_back(x)</code>，均摊时间复杂度是？',
      opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 0,
      why: '扩容那一次是 O(n)，但容量翻倍后要过很久才再扩容，所以 n 次操作总共 O(n)，均摊 O(1)。'
    },
    {
      q: '在无权图上求起点 s 到终点 t 的最少边数，最合适的是？',
      opts: ['冒泡排序', '广度优先搜索 BFS', '快速排序', '并查集'],
      answer: 1,
      why: 'BFS 按层扩展，第一次到达 t 时走过的边数一定最少，复杂度 O(n + m)。'
    },
    {
      q: '计算 1 + 2 + … + n，用 <code>for</code> 循环累加的时间复杂度是？',
      opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      why: '循环体执行 n 次，每次 O(1)，总计 O(n)。如果改用求和公式就能做到 O(1)。'
    },
    {
      q: '要计算 <code>100000 * 100000</code> 并存进变量，应该怎么写？',
      opts: ['int x = 100000 * 100000;', 'long long x = 1LL * 100000 * 100000;', 'char x = 100000 * 100000;', 'double 一定不会溢出'],
      answer: 1,
      why: 'int 大约是 2.1×10⁹，10¹⁰ 会溢出。用 <code>1LL</code> 把乘法提前转成 64 位，结果才正确。'
    }
  ];

  /* ---------------- 数据：知识图谱 ---------------- */
  const KNOW = [
    { icon: 'int', t: '变量与类型', en: 'types', d: '每种方块都有血量、伤害、冷却三个字段，int 装不下时换 long long。', tags: ['int', 'long long', '溢出'] },
    { icon: 'for', t: '循环与分支', en: 'loop / if', d: '每帧推进游戏世界靠循环；目标血量决定走哪条分支，触发暴击。', tags: ['for', 'while', 'if-else'] },
    { icon: '[]', t: '数组与 vector', en: 'array / vector', d: '格子用二维数组存；vector 当肉盾，顺便理解扩容和均摊复杂度。', tags: ['a[i][j]', 'push_back'] },
    { icon: '⇅', t: '排序与贪心', en: 'sort / greedy', d: 'sort 卡每次打血最少的虫子——局部最优换整体收益。', tags: ['sort', 'cmp', '贪心'] },
    { icon: 'BFS', t: '搜索', en: 'bfs / dfs', d: 'BFS 以自身为起点层层扩散，正好是 3×3 范围伤害的形状。', tags: ['queue', 'vis[]'] },
    { icon: 'fn', t: '函数与递归', en: 'function', d: '把“开火”封成函数，参数是目标与伤害，主循环只管调用。', tags: ['void', '参数', '递归'] },
    { icon: 'O', t: '复杂度分析', en: 'complexity', d: '每种防御塔都标了复杂度：为什么 sort 更贵、BFS 更慢但能打一片。', tags: ['O(1)', 'O(n log n)'] },
    { icon: '*', t: '指针与内存', en: 'pointer', d: 'new 申请内存、delete 释放；虫子叫“内存泄漏”不是随便起的名。', tags: ['new', 'delete', 'nullptr'] }
  ];

  /* ---------------- 状态 ---------------- */
  const G = {
    phase: 'idle',           // idle | playing | intermission | quiz | paused | over | won
    memory: 250, hp: 100, maxHp: 100,
    wave: 0, score: 0, kills: 0,
    plants: new Map(),       // "r,c" -> plant
    plantList: [],
    bugs: [], bullets: [],
    cds: {},                 // id -> remaining
    queue: [], spawnTimer: 0, spawnGap: 2, rowBag: [],
    interTimer: 0, chipTimer: 4,
    mowers: [],
    selected: null,
    quizDone: new Set(),
    startedAt: 0, elapsed: 0,
    sound: false
  };

  /* ---------------- DOM ---------------- */
  const board = $('#board');
  const grid = $('#grid');
  const entityLayer = $('#entityLayer');
  const fxLayer = $('#fxLayer');
  const chipLayer = $('#chipLayer');
  const cardsEl = $('#cards');
  const consoleEl = $('#console');
  const hintText = $('#hintText');
  const bannerEl = $('#banner');
  const startOverlay = $('#startOverlay');
  const gate = $('#gate');
  const START_HTML = startOverlay.innerHTML;

  /* ---------------- 工具 ---------------- */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const escHTML = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const pxX = x => (x / COLS) * 100 + '%';
  const pxY = r => ((r + 0.5) / ROWS) * 100 + '%';

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ---------------- 音效 ---------------- */
  let actx = null;
  function beep(freq, dur = 0.08, type = 'sine', gain = 0.05) {
    if (!G.sound) return;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.value = gain;
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + dur);
    } catch (e) { /* 忽略 */ }
  }

  /* ---------------- 代码高亮 ---------------- */
  const KW = new Set(['for', 'while', 'if', 'else', 'return', 'break', 'continue', 'new', 'delete', 'using', 'namespace', 'struct', 'class', 'const', 'auto', 'true', 'false', 'do', 'switch', 'case', 'nullptr']);
  const TY = new Set(['int', 'long', 'char', 'bool', 'void', 'double', 'float', 'string', 'vector', 'queue', 'pair', 'size_t', 'unsigned', 'short']);
  const BI = new Set(['cout', 'cin', 'endl', 'sort', 'push_back', 'push', 'pop', 'front', 'back', 'size', 'begin', 'end', 'empty', 'main', 'max', 'min', 'abs']);

  function highlight(src) {
    let out = '', i = 0;
    const n = src.length;
    const esc = c => c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c;
    while (i < n) {
      const ch = src[i];
      if (ch === '/' && src[i + 1] === '/') {
        let j = src.indexOf('\n', i); if (j < 0) j = n;
        out += `<span class="tk-cm">${escHTML(src.slice(i, j))}</span>`;
        i = j; continue;
      }
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < n && src[j] !== ch) { if (src[j] === '\\') j++; j++; }
        j = Math.min(j + 1, n);
        out += `<span class="tk-str">${escHTML(src.slice(i, j))}</span>`;
        i = j; continue;
      }
      if (ch >= '0' && ch <= '9') {
        let j = i;
        while (j < n && /[0-9a-zA-Z.]/.test(src[j])) j++;
        out += `<span class="tk-num">${src.slice(i, j)}</span>`;
        i = j; continue;
      }
      if (/[A-Za-z_]/.test(ch)) {
        let j = i;
        while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
        const w = src.slice(i, j);
        if (KW.has(w)) out += `<span class="tk-kw">${w}</span>`;
        else if (TY.has(w)) out += `<span class="tk-type">${w}</span>`;
        else if (BI.has(w)) out += `<span class="tk-fn">${w}</span>`;
        else out += w;
        i = j; continue;
      }
      out += esc(ch); i++;
    }
    return out;
  }

  /* ---------------- 日志 ---------------- */
  function log(msg, cls = 'info') {
    const t = new Date(G.startedAt ? Date.now() - G.startedAt : 0);
    const mm = String(Math.floor(t / 60000)).padStart(2, '0');
    const ss = String(Math.floor((t % 60000) / 1000)).padStart(2, '0');
    const row = document.createElement('div');
    row.innerHTML = `<span class="t">${mm}:${ss}</span><span class="${cls}">${escHTML(msg)}</span>`;
    consoleEl.appendChild(row);
    while (consoleEl.children.length > 60) consoleEl.removeChild(consoleEl.firstChild);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }

  /* ---------------- 提示 ---------------- */
  let hintTimer = 0;
  function hint(text, warn = false) {
    hintText.textContent = text;
    hintText.classList.toggle('warn', warn);
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => {
      hintText.textContent = G.selected ? `${G.selected.name} · 点击草坪部署` : '选择一张卡开始';
      hintText.classList.remove('warn');
    }, 2200);
  }

  /* ---------------- 网格 ---------------- */
  const cellEls = [];
  function buildGrid() {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = document.createElement('div');
        cell.className = 'cell' + ((r + c) % 2 ? ' alt' : '');
        cell.dataset.r = r; cell.dataset.c = c;
        const ghost = document.createElement('span');
        ghost.className = 'ghost';
        cell.appendChild(ghost);
        cell.addEventListener('click', () => onCellClick(r, c));
        cell.addEventListener('mouseenter', () => setHover(r, c));
        cell.addEventListener('mouseleave', () => clearHover());
        grid.appendChild(cell);
        cellEls.push(cell);
      }
    }
  }
  const cellAt = (r, c) => cellEls[r * COLS + c];

  function setHover(r, c) {
    clearHover();
    if (!G.selected || (G.phase !== 'playing' && G.phase !== 'intermission')) return;
    const cell = cellAt(r, c);
    const free = !G.plants.has(r + ',' + c);
    const rich = G.memory >= G.selected.cost;
    const cool = (G.cds[G.selected.id] || 0) <= 0;
    const ok = free && rich && cool;
    cell.classList.add(ok ? 'valid' : 'invalid');
    cell.querySelector('.ghost').textContent = G.selected.glyph;
    lastHover = cell;
  }
  let lastHover = null;
  function clearHover() {
    if (lastHover) {
      lastHover.classList.remove('valid', 'invalid');
      lastHover.querySelector('.ghost').textContent = '';
      lastHover = null;
    }
  }

  /* ---------------- 卡牌 ---------------- */
  function buildCards() {
    cardsEl.innerHTML = '';
    PLANTS.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.dataset.id = p.id;
      card.dataset.p = p.id;
      card.innerHTML = `
        <span class="cnum">${i + 1}</span>
        <span class="tile" style="background:var(--pbg);color:var(--pfg);border:1.5px solid var(--pac)">${escHTML(p.glyph)}</span>
        <span class="cname">${escHTML(p.name)}</span>
        <span class="ccost">${p.cost}</span>
        <span class="cool"></span>`;
      card.addEventListener('click', () => selectCard(p.id));
      card.addEventListener('mouseenter', () => showCode(p));
      cardsEl.appendChild(card);
    });
  }

  function selectCard(id) {
    const p = PLANTS.find(x => x.id === id);
    if (!p) return;
    if (G.selected && G.selected.id === id) {
      G.selected = null;
      document.querySelectorAll('.card.selected').forEach(c => c.classList.remove('selected'));
      hint('已取消选择');
      return;
    }
    G.selected = p;
    document.querySelectorAll('.card').forEach(c => c.classList.toggle('selected', c.dataset.id === id));
    showCode(p);
    setHoverCacheClear();
    hint(`${p.name} · 点击草坪部署`);
    beep(520, 0.05, 'triangle', 0.03);
  }
  function setHoverCacheClear() { clearHover(); }

  function showCode(p) {
    $('#fileName').textContent = p.id + '.cpp';
    $('#codeName').textContent = p.name;
    $('#codeDesc').textContent = p.desc;
    $('#complexity').textContent = p.complexity;
    $('#codeBody').innerHTML = highlight(p.code);
    $('#tagKind').textContent = p.kindLabel;
    $('#tagStat').textContent = p.stat;
  }

  /* ---------------- SVG ---------------- */
  function plantSVG(def) {
    const g = escHTML(def.glyph);
    const fs = def.glyph.length <= 2 ? 40 : def.glyph.length === 3 ? 30 : def.glyph.length === 4 ? 24 : 20;
    return `<svg viewBox="0 0 100 100">
      <rect x="6" y="6" width="88" height="88" rx="27" fill="var(--pbg)" stroke="var(--pac)" stroke-width="2.4"/>
      <circle cx="50" cy="50" r="35" fill="#fff" opacity=".14"/>
      <text x="50" y="50" text-anchor="middle" dominant-baseline="central"
        font-family="ui-monospace,Menlo,monospace" font-size="${fs}" font-weight="800"
        fill="var(--pfg)" letter-spacing="-1">${g}</text>
    </svg>`;
  }

  function bugSVG(def) {
    return `<svg viewBox="0 0 100 100">
      <g class="b-walk">
        <path d="M30 62 L13 76 M27 51 L10 47 M29 72 L15 90
                 M70 62 L87 76 M73 51 L90 47 M71 72 L85 90"
              stroke="${def.leg}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".85"/>
        <path d="M37 26 L30 12 M63 26 L70 12" stroke="${def.leg}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="30" cy="11" r="4" fill="${def.head}"/>
        <circle cx="70" cy="11" r="4" fill="${def.head}"/>
        <ellipse cx="50" cy="58" rx="27" ry="24" fill="${def.body}"/>
        <circle cx="50" cy="40" r="18" fill="${def.head}"/>
        <circle cx="43" cy="38" r="5.4" fill="#fff"/>
        <circle cx="57" cy="38" r="5.4" fill="#fff"/>
        <circle cx="44" cy="38.6" r="2.6" fill="#2a1a08"/>
        <circle cx="58" cy="38.6" r="2.6" fill="#2a1a08"/>
        <text x="50" y="66" text-anchor="middle" dominant-baseline="central"
              font-family="ui-monospace,Menlo,monospace" font-size="17"
              font-weight="800" fill="rgba(255,255,255,.9)">${escHTML(def.mark)}</text>
      </g>
    </svg>`;
  }

  /* ---------------- 特效 ---------------- */
  function floatNum(x, row, text, color = '') {
    const d = document.createElement('div');
    d.className = 'floatnum';
    d.textContent = text;
    d.style.left = pxX(x);
    d.style.top = pxY(row);
    if (color) d.style.color = color;
    fxLayer.appendChild(d);
    setTimeout(() => d.remove(), 820);
  }

  function beam(x1, x2, row, color) {
    const d = document.createElement('div');
    d.className = 'beam';
    d.style.left = pxX(x1);
    d.style.top = pxY(row);
    d.style.width = ((x2 - x1) / COLS * 100) + '%';
    d.style.background = `linear-gradient(90deg, ${color}, transparent)`;
    fxLayer.appendChild(d);
    setTimeout(() => d.remove(), 320);
  }

  function ring(x, row, color = '') {
    const d = document.createElement('div');
    d.className = 'ring';
    d.style.left = pxX(x);
    d.style.top = pxY(row);
    if (color) d.style.borderColor = color;
    fxLayer.appendChild(d);
    setTimeout(() => d.remove(), 580);
  }

  function boom(x, row) {
    const d = document.createElement('div');
    d.className = 'boom';
    d.style.left = pxX(x);
    d.style.top = pxY(row);
    fxLayer.appendChild(d);
    setTimeout(() => d.remove(), 520);
    board.classList.add('shake');
    setTimeout(() => board.classList.remove('shake'), 320);
  }

  function frags(x, row) {
    const chars = [';', '}', '{', '0', '1', '#', '<', '>'];
    for (let i = 0; i < 4; i++) {
      const d = document.createElement('div');
      d.className = 'frag';
      d.textContent = chars[Math.floor(Math.random() * chars.length)];
      d.style.left = pxX(x);
      d.style.top = pxY(row);
      d.style.setProperty('--dx', rnd(-40, 40) + 'px');
      d.style.setProperty('--dy', rnd(-52, -12) + 'px');
      d.style.setProperty('--dz', rnd(-30, 30) + 'deg');
      fxLayer.appendChild(d);
      setTimeout(() => d.remove(), 720);
    }
  }

  /* ---------------- 植物 ---------------- */
  function plantAt(r, c, def) {
    const key = r + ',' + c;
    if (G.plants.has(key)) { hint('这个格子已经被占用了', true); return false; }
    if (G.phase !== 'playing' && G.phase !== 'intermission') { hint('先开始游戏再部署', true); return false; }
    if ((G.cds[def.id] || 0) > 0) { hint(`${def.name} 冷却中`, true); return false; }
    if (G.memory < def.cost) { hint('内存不足', true); beep(180, 0.12, 'square', 0.04); return false; }

    G.memory -= def.cost;
    G.cds[def.id] = def.cd;
    const p = {
      def, r, c, hp: def.hp, maxHp: def.hp,
      timer: def.kind === 'bomb' ? 0.55 : def.rate * 0.55
    };
    const el = document.createElement('div');
    el.className = 'plant';
    el.dataset.p = def.id;
    el.style.left = pxX(c + 0.5);
    el.style.top = pxY(r);
    el.innerHTML = plantSVG(def) + `<div class="p-hp"><i style="width:100%"></i></div>`;
    entityLayer.appendChild(el);
    p.el = el;
    G.plants.set(key, p);
    G.plantList.push(p);
    log(`部署 ${def.name} 于 (${r},${c})  −${def.cost} 内存`, 'ok');
    beep(660, 0.06, 'sine', 0.035);
    buildBurst(el);
    return true;
  }

  function buildBurst(el) {
    el.classList.add('fire');
    setTimeout(() => el.classList.remove('fire'), 200);
  }

  function destroyPlant(p) {
    const key = p.r + ',' + p.c;
    if (!G.plants.has(key)) return;
    G.plants.delete(key);
    const i = G.plantList.indexOf(p);
    if (i >= 0) G.plantList.splice(i, 1);
    p.el.classList.add('dying');
    frags(p.c + 0.5, p.r);
    log(`${p.def.name} 被啃掉了！`, 'err');
    setTimeout(() => p.el.remove(), 320);
  }

  function damagePlant(p, dmg) {
    p.hp -= dmg;
    p.el.classList.add('hurt');
    const bar = p.el.querySelector('.p-hp i');
    if (bar) bar.style.width = clamp(p.hp / p.maxHp * 100, 0, 100) + '%';
    if (p.hp <= 0) destroyPlant(p);
  }

  /* ---------------- 虫子 ---------------- */
  function spawnBug(type) {
    const def = BUGS[type];
    const scale = 1 + 0.05 * Math.max(0, G.wave - 1);
    if (!G.rowBag || !G.rowBag.length) {
      G.rowBag = shuffle([...Array(ROWS).keys()]);
    }
    const b = {
      def, row: G.rowBag.pop(),
      x: COLS + rnd(0.1, 0.8),
      hp: def.hp * scale, maxHp: def.hp * scale,
      speed: def.speed, slowT: 0, dead: false, eatT: 0
    };
    const el = document.createElement('div');
    el.className = 'bug';
    el.title = def.name + ' · ' + def.hp + ' HP';
    el.style.width = def.w + '%';
    el.style.left = pxX(b.x);
    el.style.top = pxY(b.row);
    el.innerHTML = bugSVG(def) + `<div class="b-hp"><i style="background:#9ccc65"></i></div>`;
    entityLayer.appendChild(el);
    b.el = el;
    G.bugs.push(b);
    return b;
  }

  const hpColor = p => p > 60 ? '#9ccc65' : p > 30 ? '#ffb300' : '#ef5350';

  function damageBug(b, dmg, atX, color) {
    if (b.dead) return;
    b.hp -= dmg;
    const pct = clamp(b.hp / b.maxHp * 100, 0, 100);
    const bar = b.el.querySelector('.b-hp i');
    if (bar) { bar.style.width = pct + '%'; bar.style.background = hpColor(pct); }
    b.el.classList.remove('hit'); void b.el.offsetWidth; b.el.classList.add('hit');
    if (dmg < 9999) floatNum(atX != null ? atX : b.x, b.row, Math.round(dmg), color || '');
    if (b.hp <= 0) killBug(b);
  }

  function killBug(b) {
    if (b.dead) return;
    b.dead = true;
    G.kills++;
    G.score += b.def.score;
    b.el.classList.add('dying');
    frags(b.x, b.row);
    beep(300, 0.06, 'square', 0.025);
    setTimeout(() => {
      b.el.remove();
      const i = G.bugs.indexOf(b);
      if (i >= 0) G.bugs.splice(i, 1);
    }, 340);
  }

  /* ---------------- 子弹 ---------------- */
  function spawnBullet(p, dmg, color, spd, kind) {
    const b = {
      x: p.c + 0.86, row: p.r, dmg,
      spd: spd || 5.8, kind: kind || 'normal',
      color, targetX: null
    };
    const el = document.createElement('div');
    el.className = 'bullet' + (kind === 'cannon' ? ' cannon' : '');
    el.style.setProperty('--bcol', color);
    el.style.left = pxX(b.x);
    el.style.top = pxY(b.row);
    entityLayer.appendChild(el);
    b.el = el;
    G.bullets.push(b);
    return b;
  }

  function updateBullets(dt) {
    for (let i = G.bullets.length - 1; i >= 0; i--) {
      const b = G.bullets[i];
      b.x += b.spd * dt;
      b.el.style.left = pxX(b.x);

      if (b.kind === 'cannon') {
        if (b.x >= b.targetX) {
          boom(b.x, b.row);
          for (const bug of [...G.bugs]) {
            if (!bug.dead && Math.abs(bug.row - b.row) <= 1 && Math.abs(bug.x - b.x) <= 1.05) {
              damageBug(bug, b.dmg, bug.x, '#ffd180');
            }
          }
          beep(120, 0.18, 'sawtooth', 0.05);
          b.el.remove(); G.bullets.splice(i, 1);
          continue;
        }
      } else {
        let hit = null;
        for (const bug of G.bugs) {
          if (!bug.dead && bug.row === b.row && Math.abs(bug.x - b.x) < 0.3) { hit = bug; break; }
        }
        if (hit) {
          damageBug(hit, b.dmg, b.x);
          b.el.remove(); G.bullets.splice(i, 1);
          continue;
        }
        if (b.x > COLS + 0.4) {
          b.el.remove(); G.bullets.splice(i, 1);
        }
      }
    }
  }

  /* ---------------- 开火 ---------------- */
  function firePlant(p) {
    const def = p.def;
    const px = p.c + 0.5;
    const ahead = G.bugs.filter(b => !b.dead && b.row === p.r && b.x > p.c + 0.1);
    const allInRow = G.bugs.filter(b => !b.dead && b.row === p.r);
    const nearest = (arr) => arr.reduce((a, b) => (!a || b.x < a.x) ? b : a, null);

    switch (def.kind) {
      case 'shooter': {
        const t = nearest(ahead);
        if (!t) return false;
        spawnBullet(p, def.dmg, def.ac);
        break;
      }
      case 'burst': {
        const t = nearest(ahead);
        if (!t) return false;
        spawnBullet(p, def.dmg, def.ac, 5.4);
        spawnBullet(p, def.dmg, def.ac, 6.6);
        spawnBullet(p, def.dmg, def.ac, 7.8);
        break;
      }
      case 'lowhp': {
        const t = allInRow.reduce((a, b) => (!a || b.hp < a.hp) ? b : a, null);
        if (!t) return false;
        if (t.x > px) beam(px + 0.35, t.x, p.r, def.ac);
        damageBug(t, def.dmg, t.x, def.fg);
        break;
      }
      case 'branch': {
        const t = nearest(ahead);
        if (!t) return false;
        const crit = t.hp * 2 > t.maxHp;
        beam(px + 0.35, t.x, p.r, crit ? '#ffb300' : def.ac);
        damageBug(t, crit ? def.dmg : 18, t.x, crit ? '#ffa000' : '');
        if (crit) floatNum(t.x, p.r, 'if(true)', '#ff8f00');
        break;
      }
      case 'aoe': {
        const inArea = G.bugs.filter(b => !b.dead &&
          Math.abs(b.row - p.r) <= 1 && Math.abs(b.x - px) <= 1.05);
        if (!inArea.length) return false;
        ring(px, p.r, def.ac);
        for (const b of inArea) {
          damageBug(b, def.dmg, b.x, def.fg);
          b.slowT = 3.2;
          b.el.classList.add('slow');
        }
        break;
      }
      case 'cannon': {
        const t = nearest(ahead);
        if (!t) return false;
        const bullet = spawnBullet(p, def.dmg, def.ac, 4.2, 'cannon');
        bullet.targetX = clamp(t.x, p.c + 1, COLS + 0.3);
        break;
      }
      default: return false;
    }
    buildBurst(p.el);
    return true;
  }

  /* ---------------- 更新：植物 ---------------- */
  function updatePlants(dt) {
    for (const p of [...G.plantList]) {
      const def = p.def;
      if (def.kind === 'wall') continue;

      if (def.kind === 'producer') {
        p.timer -= dt;
        if (p.timer <= 0) {
          p.timer = def.rate;
          addMemory(def.gain);
          floatNum(p.c + 0.5, p.r, '+' + def.gain, '#b26a00');
          buildBurst(p.el);
        }
        continue;
      }

      if (def.kind === 'bomb') {
        p.timer -= dt;
        if (p.timer <= 0) {
          boom(p.c + 0.5, p.r);
          for (const b of [...G.bugs]) {
            if (!b.dead && Math.abs(b.row - p.r) <= 1 && Math.abs(b.x - (p.c + 0.5)) <= 1.05) {
              damageBug(b, def.dmg, b.x, '#e53935');
            }
          }
          log('delete[] 释放内存，范围清场', 'warn');
          const el = p.el;
          G.plants.delete(p.r + ',' + p.c);
          const i = G.plantList.indexOf(p);
          if (i >= 0) G.plantList.splice(i, 1);
          el.classList.add('dying');
          setTimeout(() => el.remove(), 320);
        }
        continue;
      }

      p.timer -= dt;
      if (p.timer <= 0) {
        if (firePlant(p)) p.timer = def.rate;
        else p.timer = 0.18;
      }
    }
  }

  /* ---------------- 更新：虫子 ---------------- */
  function updateBugs(dt) {
    for (const b of [...G.bugs]) {
      if (b.dead) continue;
      if (b.slowT > 0) {
        b.slowT -= dt;
        if (b.slowT <= 0) b.el.classList.remove('slow');
      }
      const slow = b.slowT > 0 ? 0.55 : 1;

      let blocker = null;
      for (const p of G.plantList) {
        if (p.r !== b.row) continue;
        if (Math.abs((p.c + 0.5) - b.x) < 0.6) { blocker = p; break; }
      }

      if (blocker) {
        b.eatT = 0.18;
        damagePlant(blocker, b.def.dps * dt);
      } else {
        b.x -= b.speed * slow * dt;
        b.el.style.left = pxX(b.x);
      }

      if (b.x < 0.16) {
        breach(b);
      }
    }
  }

  function breach(b) {
    const row = b.row;
    const mower = G.mowers[row];
    if (mower && !mower.used) {
      mower.used = true;
      mower.el.classList.add('fired');
      mower.el.style.transform = `translateX(${board.clientWidth + 30}px)`;
      log(`g++ 启动，清扫第 ${row + 1} 行`, 'warn');
      beep(220, 0.2, 'sawtooth', 0.05);
      // 触发者被卷入，不再扣通过率
      b.dead = true;
      b.el.remove();
      const bi = G.bugs.indexOf(b);
      if (bi >= 0) G.bugs.splice(bi, 1);
      setTimeout(() => {
        for (const bug of [...G.bugs]) {
          if (!bug.dead && bug.row === row) {
            damageBug(bug, 99999, bug.x, '#c62828');
          }
        }
        mower.el.style.opacity = '0';
      }, 520);
      return;
    }
    b.dead = true;
    b.el.remove();
    const i = G.bugs.indexOf(b);
    if (i >= 0) G.bugs.splice(i, 1);
    G.hp = Math.max(0, G.hp - b.def.dmg);
    gate.classList.add('hit');
    setTimeout(() => gate.classList.remove('hit'), 420);
    floatNum(0.3, b.row, '-' + b.def.dmg, '#c62828');
    log(`${b.def.name} 突破防线 −${b.def.dmg}%`, 'err');
    beep(90, 0.22, 'square', 0.06);
    renderHP();
    if (G.hp <= 0) endGame(false);
  }

  /* ---------------- 内存 ---------------- */
  function addMemory(n) {
    G.memory += n;
    const chip = document.querySelector('.hud-chip.mem');
    if (chip) { chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump'); }
  }

  function spawnChip() {
    if (G.phase !== 'playing') return;
    const r = Math.floor(rnd(0, ROWS));
    const x = rnd(0.6, COLS - 0.4);
    const d = document.createElement('div');
    d.className = 'chip';
    d.textContent = '+25';
    d.style.left = pxX(x);
    d.style.top = pxY(r);
    d.addEventListener('click', () => {
      if (d.classList.contains('collected')) return;
      d.classList.add('collected');
      addMemory(25);
      floatNum(x, r, '+25', '#b26a00');
      beep(880, 0.07, 'sine', 0.04);
      setTimeout(() => d.remove(), 380);
    });
    chipLayer.appendChild(d);
    setTimeout(() => { if (!d.classList.contains('collected')) d.remove(); }, 7800);
  }

  /* ---------------- 渲染 ---------------- */
  function renderHP() {
    const pct = clamp(G.hp / G.maxHp * 100, 0, 100);
    $('#hpFill').style.width = pct + '%';
    $('#hpFill').className = 'hp-fill' + (pct <= 30 ? ' danger' : pct <= 60 ? ' warn' : '');
    $('#hpVal').textContent = Math.round(pct) + '%';
    $('#gateHp').textContent = Math.round(pct);
    const fill = $('#gateFill');
    if (fill) {
      fill.style.height = pct + '%';
      fill.classList.toggle('danger', pct <= 30);
    }
    $('#memVal').textContent = G.memory;
    $('#waveVal').textContent = G.wave;
    $('#scoreVal').textContent = G.score;
  }

  function renderCards(dt) {
    for (const card of cardsEl.children) {
      const id = card.dataset.id;
      const def = PLANTS.find(p => p.id === id);
      const cd = G.cds[id] || 0;
      const cooling = cd > 0;
      card.classList.toggle('cooling', cooling);
      card.classList.toggle('poor', G.memory < def.cost);
      if (cooling) {
        const cool = card.querySelector('.cool');
        cool.style.transform = `scaleY(${clamp(cd / def.cd, 0, 1)})`;
      }
    }
  }

  /* ---------------- 波次 ---------------- */
  function banner(k, num, text) {
    bannerEl.innerHTML = `<span class="banner-k">${escHTML(k)}</span><b>${escHTML(String(num))}</b><span class="banner-t">${escHTML(text)}</span>`;
    bannerEl.classList.remove('show'); void bannerEl.offsetWidth; bannerEl.classList.add('show');
  }

  function startWave(n) {
    if (n > WAVES.length) return;
    G.wave = n;
    G.phase = 'playing';
    const w = WAVES[n - 1];
    const queue = [];
    for (const [type, count] of w.bugs) for (let i = 0; i < count; i++) queue.push(type);
    shuffle(queue);
    if (queue.includes('boss')) {
      const idx = queue.indexOf('boss');
      queue.splice(idx, 1);
      queue.splice(Math.floor(queue.length * 0.78), 0, 'boss');
    }
    G.queue = queue;
    G.spawnGap = w.gap;
    G.spawnTimer = 1.6;
    startOverlay.classList.add('hide');
    banner('WAVE', n, w.name);
    log(`第 ${n} 波开始 · ${w.name}`, 'warn');
    // 新手引导：第一波自动选中 new
    if (n === 1 && !G.plantList.length && !G.selected) {
      setTimeout(() => {
        if (!G.selected && G.phase === 'playing') {
          selectCard('new');
          hint('第一步：先种一个 new 攒内存');
        }
      }, 900);
    }
    renderHP();
    beep(440, 0.12, 'triangle', 0.04);
  }

  function waveCleared() {
    G.score += 100;
    G.phase = 'intermission';
    G.interTimer = 6.5;
    banner('CLEAR', G.wave, '防线仍在');
    log(`第 ${G.wave} 波清理完成 +100 分`, 'ok');
    renderHP();
    if (G.wave >= WAVES.length) {
      endGame(true);
      return;
    }
    if (G.wave % 3 === 0 && !G.quizDone.has(G.wave)) {
      G.quizDone.add(G.wave);
      G.pendingQuiz = true;
    }
  }

  function afterIntermission() {
    if (G.pendingQuiz) {
      G.pendingQuiz = false;
      showQuiz();
      return;
    }
    startWave(G.wave + 1);
  }

  /* ---------------- 测验 ---------------- */
  let quizCurrent = null;
  const quizModal = $('#quizModal');
  const quizOpts = $('#quizOpts');
  const quizFb = $('#quizFb');
  const quizNext = $('#quizNext');

  function showQuiz() {
    G.phase = 'quiz';
    const idx = (Math.floor(G.wave / 3) - 1 + QUIZZES.length) % QUIZZES.length;
    quizCurrent = QUIZZES[idx];
    $('#quizTitle').textContent = `检查点 · 第 ${G.wave} 波后`;
    $('#quizQ').innerHTML = quizCurrent.q;
    quizOpts.innerHTML = '';
    quizFb.textContent = '';
    quizNext.disabled = true;
    quizNext.textContent = '继续';
    quizCurrent.opts.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.className = 'opt';
      btn.innerHTML = `<span class="k">${'ABCD'[i]}</span><span>${o}</span>`;
      btn.addEventListener('click', () => answerQuiz(i));
      quizOpts.appendChild(btn);
    });
    quizModal.classList.add('open');
    log('触发编译检查点：答对 +120 内存', 'info');
  }

  function answerQuiz(i) {
    const correct = i === quizCurrent.answer;
    [...quizOpts.children].forEach((b, k) => {
      b.classList.add('locked');
      if (k === quizCurrent.answer) b.classList.add('right');
      else if (k === i) b.classList.add('wrong');
    });
    if (correct) {
      addMemory(120);
      quizFb.innerHTML = `<b>✓ 正确，+120 内存。</b><br>${quizCurrent.why}`;
      beep(880, 0.1, 'sine', 0.05);
      G.score += 50;
    } else {
      quizFb.innerHTML = `✗ 正确答案是 <b>${'ABCD'[quizCurrent.answer]}</b>。<br>${quizCurrent.why}`;
      beep(220, 0.14, 'square', 0.04);
    }
    quizNext.disabled = false;
    quizNext.textContent = '继续编译';
  }

  quizNext.addEventListener('click', () => {
    quizModal.classList.remove('open');
    startWave(G.wave + 1);
  });

  /* ---------------- 主循环 ---------------- */
  let lastTs = 0;
  function tick(ts) {
    const dt = clamp((ts - lastTs) / 1000 || 0, 0, 0.05);
    lastTs = ts;

    if (G.phase === 'playing') {
      G.elapsed += dt;
      updateSpawn(dt);
      updateBugs(dt);
      updatePlants(dt);
      updateBullets(dt);

      G.chipTimer -= dt;
      if (G.chipTimer <= 0) { G.chipTimer = rnd(6.0, 8.4); spawnChip(); }

      for (const id in G.cds) if (G.cds[id] > 0) G.cds[id] = Math.max(0, G.cds[id] - dt);

      renderHP();
      renderCards();
    } else if (G.phase === 'intermission') {
      G.interTimer -= dt;
      for (const id in G.cds) if (G.cds[id] > 0) G.cds[id] = Math.max(0, G.cds[id] - dt);
      renderCards();
      if (G.interTimer <= 0) afterIntermission();
    }

    requestAnimationFrame(tick);
  }

  function updateSpawn(dt) {
    if (G.queue.length) {
      G.spawnTimer -= dt;
      if (G.spawnTimer <= 0) {
        spawnBug(G.queue.shift());
        G.spawnTimer = G.spawnGap;
      }
    } else if (!G.bugs.length) {
      waveCleared();
    }
  }

  /* ---------------- 结束 / 重置 ---------------- */
  const endModal = $('#endModal');
  function endGame(won) {
    if (G.phase === 'over' || G.phase === 'won') return;
    G.phase = won ? 'won' : 'over';
    $('#endIcon').textContent = won ? '✓' : '×';
    $('#endIcon').className = 'end-icon' + (won ? '' : ' fail');
    $('#endTitle').textContent = won ? '编译通过 · Accepted' : '编译失败 · Runtime Error';
    $('#endDesc').innerHTML = won
      ? '10 波虫子全部清理，<code>main()</code> 正常返回 0。<br>你用 CSP-J 的语法救了自己的程序。'
      : '虫子突破了 <code>main()</code>，程序以非零状态退出。<br>再试一次，多铺 <code>new</code> 和 <code>vector</code>。';
    $('#endStats').innerHTML = `
      <div><b>${G.wave}</b><i>抵达波次</i></div>
      <div><b>${G.kills}</b><i>击杀虫子</i></div>
      <div><b>${G.score}</b><i>总分</i></div>
      <div><b>${Math.round(G.hp)}%</b><i>剩余通过率</i></div>`;
    endModal.classList.add('open');
    log(won ? '程序正常退出，return 0' : '程序异常终止', won ? 'ok' : 'err');
  }

  function resetGame() {
    for (const el of [...entityLayer.children]) el.remove();
    for (const el of [...fxLayer.children]) el.remove();
    for (const el of [...chipLayer.children]) el.remove();
    G.phase = 'idle';
    G.memory = 250; G.hp = 100; G.score = 0; G.kills = 0; G.wave = 0;
    G.plants.clear(); G.plantList = []; G.bugs = []; G.bullets = [];
    G.cds = {}; G.queue = []; G.rowBag = []; G.spawnTimer = 0; G.interTimer = 0;
    G.chipTimer = 4; G.selected = null; G.quizDone.clear();
    G.pendingQuiz = false;
    G.startedAt = Date.now(); G.elapsed = 0;
    G.mowers = [];

    // 割草机（g++ 一键清理）
    const rail = $('#mowerRail');
    rail.innerHTML = '';
    for (let r = 0; r < ROWS; r++) {
      const m = document.createElement('div');
      m.className = 'mower';
      m.textContent = 'g++';
      m.title = `第 ${r + 1} 行 · g++ 一键清理`;
      rail.appendChild(m);
      G.mowers.push({ used: false, el: m });
    }

    document.querySelectorAll('.card').forEach(c => {
      c.classList.remove('selected', 'cooling', 'poor', 'bomb-used');
      const cool = c.querySelector('.cool');
      if (cool) cool.style.transform = 'scaleY(0)';
    });
    startOverlay.innerHTML = START_HTML;
    startOverlay.classList.remove('hide');
    endModal.classList.remove('open');
    quizModal.classList.remove('open');
    consoleEl.innerHTML = '';
    log('g++ main.cpp -std=c++14 -O2', 'info');
    log('编译成功，等待部署……', 'ok');
    renderHP();
    renderCards();
    showCode(PLANTS[0]);
  }

  /* ---------------- 交互 ---------------- */
  function onCellClick(r, c) {
    if (!G.selected) {
      const p = G.plants.get(r + ',' + c);
      if (p) showCode(p.def);
      else hint('先在下方选一张卡');
      return;
    }
    const ok = plantAt(r, c, G.selected);
    if (ok) {
      clearHover();
      setHover(r, c);
      const def = G.selected;
      if (def.kind === 'bomb' || G.memory < def.cost) {
        G.selected = null;
        document.querySelectorAll('.card.selected').forEach(c => c.classList.remove('selected'));
      }
    }
  }

  startOverlay.addEventListener('click', (e) => {
    if (e.target.closest('#btnPlay')) {
      if (G.phase === 'idle') { G.startedAt = Date.now(); startWave(1); }
    } else if (e.target.closest('#btnResume')) {
      togglePause();
    }
  });

  $('#btnStart').addEventListener('click', () => {
    document.getElementById('game').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { if (G.phase === 'idle') { G.startedAt = Date.now(); startWave(1); } }, 520);
  });

  $('#btnRestart').addEventListener('click', () => { resetGame(); hint('已重置'); });

  $('#btnPause').addEventListener('click', togglePause);
  function togglePause() {
    if (G.phase === 'playing') {
      G.phase = 'paused';
      startOverlay.classList.remove('hide');
      startOverlay.querySelector('.start-card').innerHTML = `<div class="start-badge mono">||</div><h3>已暂停</h3><p>按 <kbd>空格</kbd> 或点击下方按钮继续。</p><button class="btn btn-filled" id="btnResume">继续</button>`;
    } else if (G.phase === 'paused') {
      G.phase = 'playing';
      startOverlay.classList.add('hide');
    }
  }

  $('#btnTheme').addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme;
    document.documentElement.dataset.theme = cur === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('cd-theme', document.documentElement.dataset.theme); } catch (e) { }
  });

  $('#btnSound').addEventListener('click', (e) => {
    G.sound = !G.sound;
    e.currentTarget.setAttribute('aria-pressed', String(G.sound));
    if (G.sound) beep(660, 0.08, 'sine', 0.04);
  });

  $('#btnClearLog').addEventListener('click', () => { consoleEl.innerHTML = ''; });

  $('#helpClose').addEventListener('click', () => $('#helpModal').classList.remove('open'));
  $('#btnHelp').addEventListener('click', () => $('#helpModal').classList.add('open'));
  $('#endAgain').addEventListener('click', () => { resetGame(); });
  $('#endClose').addEventListener('click', () => endModal.classList.remove('open'));

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key >= '1' && e.key <= '9') {
      const p = PLANTS[+e.key - 1];
      if (p) selectCard(p.id);
    } else if (e.code === 'Space') {
      e.preventDefault();
      if (G.phase === 'playing' || G.phase === 'paused') togglePause();
    } else if (e.key === 'Escape') {
      G.selected = null;
      document.querySelectorAll('.card.selected').forEach(c => c.classList.remove('selected'));
      clearHover();
      document.getElementById('helpModal').classList.remove('open');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && G.phase === 'playing') togglePause();
  });

  /* 点击卡牌 / 按钮的涟漪 */
  document.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('.btn, .card');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const d = Math.max(rect.width, rect.height) * 0.6;
    const r = document.createElement('span');
    r.className = 'ripple';
    r.style.width = r.style.height = d + 'px';
    r.style.left = (e.clientX - rect.left - d / 2) + 'px';
    r.style.top = (e.clientY - rect.top - d / 2) + 'px';
    if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
    target.appendChild(r);
    setTimeout(() => r.remove(), 640);
  }, { passive: true });

  /* ---------------- 主题：植物配色变量 ---------------- */
  function buildPlantTheme() {
    const css = PLANTS.map(p => `
[data-p="${p.id}"]{--pbg:${p.bg};--pac:${p.ac};--pfg:${p.fg}}
html[data-theme="dark"] [data-p="${p.id}"]{--pbg:${p.bgD};--pac:${p.acD};--pfg:${p.fgD}}`).join('');
    const s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
  }

  /* ---------------- 知识图谱 ---------------- */  function buildKnow() {
    const wrap = $('#knowGrid');
    const tones = ['', 'tone-b', 'tone-c', 'tone-d'];
    wrap.innerHTML = KNOW.map((k, i) => `
      <article class="know-card ${tones[i % 4]}">
        <div class="kc-top">
          <span class="kc-icon">${escHTML(k.icon)}</span>
          <div>
            <h4>${escHTML(k.t)}</h4>
            <span class="kc-en">${escHTML(k.en)}</span>
          </div>
        </div>
        <p>${escHTML(k.d)}</p>
        <div class="kc-tags">${k.tags.map(t => `<span>${escHTML(t)}</span>`).join('')}</div>
      </article>`).join('');
  }

  /* ---------------- Hero 漂浮 token ---------------- */
  function buildTokens() {
    const list = ['int', 'for (i=0;i<n;i++)', 'vector<int>', 'O(n log n)', 'return 0;',
      'queue<pair<int,int>>', 'sort(a, a+n)', 'if (a > b)', 'long long', 'delete[]', 'while (true)', 'push_back()'];
    const wrap = $('#heroTokens');
    const spots = [
      [72, 12], [84, 26], [63, 40], [88, 58], [70, 74], [40, 8], [25, 22], [10, 62], [30, 80], [52, 66], [90, 84], [15, 36]
    ];
    list.forEach((t, i) => {
      const s = document.createElement('span');
      s.className = 'token';
      s.textContent = t;
      const [x, y] = spots[i % spots.length];
      s.style.left = x + '%';
      s.style.top = y + '%';
      s.style.setProperty('--rot', rnd(-4, 4).toFixed(1) + 'deg');
      s.style.animationDelay = (-rnd(0, 12)).toFixed(1) + 's';
      s.style.animationDuration = rnd(10, 16).toFixed(1) + 's';
      wrap.appendChild(s);
    });
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    try {
      const saved = localStorage.getItem('cd-theme');
      if (saved) document.documentElement.dataset.theme = saved;
      else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
        document.documentElement.dataset.theme = 'dark';
    } catch (e) { }
    buildGrid();
    buildPlantTheme();
    buildCards();
    buildKnow();
    buildTokens();
    resetGame();
    requestAnimationFrame(tick);
  }

  init();
})();
