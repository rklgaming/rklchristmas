/* RKL Yuletide - interactive guide. The numbers come from assets/data.js (tools/gen_guide_data.py reads the pack). */
(() => {
'use strict';
const G = window.GUIDE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const REPO = 'https://github.com/rklgaming/rklchristmas';
const BLOB = REPO + '/blob/main/';
const DISCORD = 'https://discord.gg/sBFhxRBJvX';
const GET_URL = DISCORD;   // the pack is a free download on Tebex: put the Tebex package link here once it is up
const IMG = (name) => `live/html/assets/items/${name}.png`;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const date = ([m, d]) => `${MONTHS[m - 1]} ${d}`;
const store = {
    get(k, d) { try { const v = localStorage.getItem('ytguide:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ytguide:' + k, JSON.stringify(v)); } catch (e) { /* private window */ } },
};
const setting = (path) => { for (const g of G.settings) for (const r of g.rows) if (r.path === path) return r; return null; };
const plain = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };
const words = (q) => q.toLowerCase().split(/\s+/).filter(Boolean);
const hits = (text, ws) => ws.every((w) => text.includes(w));
const mark = (text, ws) => {
    let out = esc(text);
    for (const w of ws) out = out.replace(new RegExp(`(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![^<]*>)`, 'gi'), '<mark>$1</mark>');
    return out;
};

/* ---------------------------------------------------------------- toast + copy */
let toastT;
function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1800);
}
async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); } catch (e) {
        const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e2) { /* nothing more to try */ } ta.remove();
    }
    if (btn) { const old = btn.textContent; btn.textContent = 'Copied'; btn.classList.add('ok'); setTimeout(() => { btn.textContent = old; btn.classList.remove('ok'); }, 1400); }
    toast('Copied to the clipboard');
}
const codebox = (code) => `<div class="codebox"><pre><code>${esc(code)}</code></pre><button class="copy" data-copy="${esc(code)}">Copy</button></div>`;
document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]');
    if (b) { e.preventDefault(); copy(b.dataset.copy, b.classList.contains('copy') ? b : null); }
});

/* ---------------------------------------------------------------- top facts */
$('#version').textContent = 'v' + G.version;
$('#footVersion').textContent = 'rklchristmas ' + G.version;
const seasonText = `${date(G.season.start)} – ${date(G.season.finish)}`;
$('#seasonDates').textContent = seasonText;
$('#seasonStart').textContent = date(G.season.start);
$('#seasonEnd').textContent = date(G.season.finish);
$('#settingsCount').textContent = `${G.settings.reduce((n, g) => n + g.rows.length, 0)} settings`;

const FEATURES = [
    ['🎁', 'Gift Hunt', 'Gifts appear around the city. Some are frost-hexed: rarer loot, and a winter mischief on you.'],
    ['🔔', 'Caroling', 'Knock on doors and sing in a rhythm mini-game. Sing badly and pay for it.'],
    ['🍪', 'Yule Kitchen', `Gather ingredients from the bushes and cook ${G.recipes.length} treats with real effects.`],
    ['🎄', 'The Great Yule Tree', 'The whole server hangs ornaments on one tree. Every stage gives everyone a gift.'],
    ['📅', 'Advent Calendar', `${G.advent.length} doors, one a day, each with its own gift.`],
    ['🌙', 'The Long Night', `Waves of the Frostbitten, then ${G.night.boss}: a boss fight for the whole server.`],
    ['❄️', 'Winter Mischief', `${G.mischief.length} curses: black ice, whiteout, a glowing red nose and more.`],
    ['👑', 'Admin panel', 'Every setting, every spot and every decoration, changed in game with the mouse.'],
];
$('#features').innerHTML = FEATURES.map(([i, t, d]) => `<div class="feature"><div class="ico">${i}</div><b>${t}</b><span>${d}</span></div>`).join('');

/* ---------------------------------------------------------------- snow */
(() => {
    const cv = $('#snow');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cx = cv.getContext('2d');
    let W, H, flakes = [];
    const size = () => {
        W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio;
        const n = Math.round(Math.min(110, innerWidth / 14));
        flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.8 + .6) * devicePixelRatio, s: Math.random() * .5 + .25, d: Math.random() * Math.PI * 2 }));
    };
    size(); addEventListener('resize', size);
    const tick = () => {
        cx.clearRect(0, 0, W, H);
        cx.fillStyle = 'rgba(255,255,255,.75)';
        for (const f of flakes) {
            f.y += f.s * devicePixelRatio; f.d += .01; f.x += Math.sin(f.d) * .35 * devicePixelRatio;
            if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
            cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, Math.PI * 2); cx.fill();
        }
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
})();

/* ---------------------------------------------------------------- side nav */
const nav = $('#sidenav');
const setNav = (open) => { document.body.classList.toggle('nav-open', open); $('#navToggle').setAttribute('aria-expanded', String(open)); };
$('#navToggle').addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
$('#navShade').addEventListener('click', () => setNav(false));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
const sections = $$('main > section[id]');
const spy = new IntersectionObserver((entries) => {
    for (const en of entries) {
        if (!en.isIntersecting) continue;
        $$('a', nav).forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
}, { rootMargin: '-35% 0px -60% 0px' });
sections.forEach((s) => spy.observe(s));

/* ---------------------------------------------------------------- live demos */
const DEMOS = [
    { id: 'menu', icon: '📖', label: 'Yule Almanac', where: `F10 · /${G.menu.command}`, q: 'demo=menu',
      text: "Every player's menu: their Cheer and rank, the advent calendar, the server's tree, the leaderboard, milestones, recipes and mischief.",
      tryit: ['Click the pages on the left side.', 'Advent: click a gold door to open it.', 'Milestones: claim the Gift Bearer reward.'] },
    { id: 'admin', icon: '👑', label: 'Admin panel', where: `/${G.commands.panel}`, q: 'demo=admin',
      text: 'One window for the whole event. In game every change is saved at once and reaches every player.',
      tryit: ['Overview: switch the season, start the Long Night.', 'Open a page under Rules and change a number: a gold diamond marks it.', 'Places: click List on a line to see its spots.', 'Decorations: search for a model.'] },
    { id: 'kitchen', icon: '🍪', label: 'Yule Kitchen', where: 'E at a kitchen', q: 'demo=kitchen',
      text: 'Pick a recipe, then stir the pot: press SPACE while the spoon is inside the gold zone.',
      tryit: ['Pick Hearthfire Cocoa and click Bake.', 'Click inside the window, then press SPACE at the right moment.', 'Miss too often and you get a Burnt Cookie.'] },
    { id: 'carol', icon: '🔔', label: 'Caroling', where: 'E at a carol door', q: 'demo=carol',
      text: 'Notes slide towards the bell. Hit enough of them and the villager gives a treat; a sour carol brings a winter mischief.',
      tryit: ['Click inside the window first.', 'Press SPACE when a note is on the bell.'] },
    { id: 'hud', icon: '✨', label: 'On screen', where: 'while playing', q: 'demo=hud',
      text: 'What players see while they play: messages, active effects with their time left, the Long Night bar and the Press E box.',
      tryit: ['Top right: Cheer and item messages.', 'Left: mischief (red) and treats (green) with time left.', 'Bottom: what E does here.'] },
    { id: 'reward', icon: '🎁', label: 'Opening a gift', where: 'E at a gift', q: 'demo=reward',
      text: 'Unwrapping takes a moment (X stops it). Then the prize card shows what came out: items, money and Cheer.',
      tryit: ['This one is frost-hexed: a cold wind and a rarer prize.'] },
    { id: 'placer', icon: '🖱️', label: 'Placing', where: 'admin · Place with the mouse', q: 'demo=placer',
      text: 'While an admin places a spot or a decoration, the panel closes and this bar shows the keys. A see-through copy follows the mouse.',
      tryit: ['Left mouse: place. Wheel: turn.', 'Page Up / Down: raise or lower.', 'Backspace: done.'] },
];
let demo = DEMOS[0];
let liveStarted = false;
const iframe = $('#liveIframe');
const demoUrl = (d) => `live/html/index.html?${d.q}`;
function showDemo(d, load = true) {
    demo = d;
    $$('#liveTabs .tab').forEach((b) => { b.classList.toggle('on', b.dataset.demo === d.id); b.setAttribute('aria-selected', String(b.dataset.demo === d.id)); });
    $('#liveInfo').innerHTML = `<h3>${d.icon} ${esc(d.label)}</h3><div class="where">${esc(d.where)}</div><p>${esc(d.text)}</p>
        <div class="try-head">Try this</div><ul class="try">${d.tryit.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
    $('#liveFull').href = demoUrl(d);
    if (load) loadDemo();
}
function loadDemo() {
    liveStarted = true;
    $('#liveLoading').classList.remove('done');
    iframe.src = demoUrl(demo) + '&r=' + Date.now().toString(36);
}
iframe.addEventListener('load', () => { if (iframe.src) setTimeout(() => $('#liveLoading').classList.add('done'), 250); });
$('#liveTabs').innerHTML = DEMOS.map((d) => `<button class="tab" role="tab" data-demo="${d.id}"><span>${d.icon}</span>${esc(d.label)}</button>`).join('');
$('#liveTabs').addEventListener('click', (e) => { const b = e.target.closest('[data-demo]'); if (b) showDemo(DEMOS.find((d) => d.id === b.dataset.demo)); });
$('#liveRestart').addEventListener('click', loadDemo);
showDemo(demo, false);
new ResizeObserver(([en]) => { iframe.style.transform = `scale(${en.contentRect.width / 1600})`; }).observe($('#liveFrame'));
new IntersectionObserver((en, ob) => { if (en[0].isIntersecting && !liveStarted) { loadDemo(); ob.disconnect(); } }, { rootMargin: '300px' }).observe($('#liveFrame'));

/* ---------------------------------------------------------------- install */
const FRAMEWORKS = [
    { id: 'esx', label: 'ESX', res: 'es_extended', inv: 'ox_inventory' },
    { id: 'qb', label: 'QBCore', res: 'qb-core', inv: 'qb-inventory' },
    { id: 'qbx', label: 'Qbox', res: 'qbx_core', inv: 'ox_inventory' },
    { id: 'standalone', label: 'None / other', res: '', inv: 'internal' },
];
const INVENTORIES = [
    { id: 'ox_inventory', label: 'ox_inventory', res: 'ox_inventory' },
    { id: 'qb-inventory', label: 'qb / ps / lj-inventory', res: 'qb-inventory' },
    { id: 'esx', label: 'ESX default', res: '' },
    { id: 'internal', label: 'None (Yule Satchel)', res: '' },
];
const inst = { fw: store.get('fw', 'esx'), inv: store.get('inv', 'ox_inventory'), done: store.get('done', []), group: store.get('group', 'group.admin'), who: store.get('who', '') };
function choice(el, list, key) {
    el.innerHTML = list.map((o) => `<button role="radio" data-v="${o.id}" aria-checked="${inst[key] === o.id}">${esc(o.label)}</button>`).join('');
}
function renderPicks() {
    choice($('#pickFramework'), FRAMEWORKS, 'fw');
    choice($('#pickInventory'), INVENTORIES, 'inv');
}
$('#pickFramework').addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]'); if (!b) return;
    inst.fw = b.dataset.v; inst.inv = FRAMEWORKS.find((f) => f.id === inst.fw).inv;
    store.set('fw', inst.fw); store.set('inv', inst.inv); renderPicks(); renderSteps();
});
$('#pickInventory').addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]'); if (!b) return;
    inst.inv = b.dataset.v; store.set('inv', inst.inv); renderPicks(); renderSteps();
});
function itemsStep() {
    const n = G.items.length;
    const snow = inst.inv === 'ox_inventory'
        ? '<div class="note">❄️ <b>Snowballs</b> are given as the <code>WEAPON_SNOWBALL</code> item, which ox_inventory already has.</div>'
        : '<div class="note">❄️ <b>Snowballs</b> are the normal GTA snowball and go straight into the player\'s hands.</div>';
    if (inst.inv === 'ox_inventory') return `<p>The pack has ${n} items. Add them to ox_inventory:</p><ol>
        <li>Open <code>rklchristmas/install/items/ox_inventory.lua</code> and copy everything below the two comment lines.</li>
        <li>Open <code>ox_inventory/data/items.lua</code> and paste it <b>inside</b> the big list, just before the last <code>}</code>.</li>
        <li>Copy every picture from <code>rklchristmas/install/images</code> into <code>ox_inventory/web/images</code>.</li>
        <li>Restart ox_inventory (or the server).</li></ol>
        <p class="muted">The treats are usable straight from the inventory: their lines point to <code>rklchristmas.useItem</code>.</p>${snow}`;
    if (inst.inv === 'qb-inventory') return `<p>The pack has ${n} items. Add them to QBCore:</p><ol>
        <li>Open <code>rklchristmas/install/items/qb-core.lua</code> and copy the lines.</li>
        <li>Open <code>qb-core/shared/items.lua</code> and paste them inside the item list.</li>
        <li>Copy every picture from <code>rklchristmas/install/images</code> into your inventory's picture folder
          (<code>qb-inventory/html/images</code>, <code>ps-inventory/html/images</code> or <code>lj-inventory/html/images</code>).</li></ol>${snow}`;
    if (inst.inv === 'esx') return `<p>The pack has ${n} items. Add them to the ESX database:</p><ol>
        <li>Run <code>rklchristmas/install/items/esx.sql</code> on your database (HeidiSQL, phpMyAdmin …).</li>
        <li>Pictures are only needed if your inventory shows pictures: copy <code>rklchristmas/install/images</code> where it reads them.</li></ol>
        <p class="muted">The pack registers the usable items by itself.</p>${snow}`;
    return `<p><b>Nothing to do.</b> Without an inventory the items go into the pack's own <b>Yule Satchel</b>: players open the
        menu (<kbd>${esc(G.menu.key)}</kbd>) → <b>Satchel</b> and use their treats from there.</p>${snow}`;
}
function adminStep() {
    const fw = inst.fw;
    const who = fw === 'esx' ? 'Players in the ESX group <code>owner</code>, <code>admin</code> or <code>superadmin</code> can open it with no extra setup.'
        : fw === 'qb' || fw === 'qbx' ? `Players with the ${fw === 'qb' ? 'QBCore' : 'Qbox'} permission <code>god</code> or <code>admin</code> can open it with no extra setup.`
        : 'Without a framework the panel is given by ACE: add the lines below to <code>server.cfg</code>.';
    const group = (inst.group || 'group.admin').trim();
    const lines = [`add_ace ${group} yuletide.admin allow`];
    const idn = inst.who.trim();
    if (idn) lines.push(`add_principal identifier.${idn.replace(/^identifier\./, '')} ${group}`);
    return `<p>Who may open the admin panel (<code>/${esc(G.commands.panel)}</code>). ${who}</p>
        <p>${fw === 'standalone' ? '' : '<b>Optional:</b> '}give it to a group by ACE (works on every framework). Type your group, and your own identifier if you are not in that group yet:</p>
        <div class="field-row">
          <label>ACE group <input type="text" id="aceGroup" value="${esc(group)}" spellcheck="false"></label>
          <label>Your identifier (optional) <input type="text" id="aceWho" value="${esc(idn)}" placeholder="fivem:1234567 or license:…" spellcheck="false"></label>
        </div>${codebox(lines.join('\n'))}
        <p class="muted">Other group names: <code>config/config.lua</code> → <code>Config.Admin.Groups</code>.</p>`;
}
function steps() {
    const fw = FRAMEWORKS.find((f) => f.id === inst.fw);
    const inv = INVENTORIES.find((i) => i.id === inst.inv);
    const before = [fw.res, inv.res].filter(Boolean);
    const cfg = (before.length ? '# already in your server.cfg:\n' + before.map((r) => `ensure ${r}`).join('\n') + '\n\n# add this line after them:\n' : '') + 'ensure rklchristmas';
    return [
        { title: 'Download the pack', html: `<p>The pack is a <b>free download on Tebex</b>. Ask for the link in our Discord, download it and
            unzip it. Inside is a folder called <b><code>rklchristmas</code></b>.</p>
            <div class="file-links"><a class="btn btn-small btn-red" href="${GET_URL}" target="_blank" rel="noopener">⬇ Get it free</a>
            <a class="btn btn-small btn-ghost" href="${DISCORD}" target="_blank" rel="noopener">Join the Discord</a></div>` },
        { title: 'Copy the folder and add it to server.cfg', html: `<p>Copy <code>rklchristmas</code> into your server's <code>resources</code> folder
            (a sub-folder such as <code>resources/[events]</code> works too). Then open <code>server.cfg</code> (txAdmin: <b>CFG Editor</b>):</p>
            ${codebox(cfg)}<div class="warn">⚠️ The folder must be called exactly <code>rklchristmas</code> (not <code>rklchristmas-1.3.0</code>, <code>rklchristmas (1)</code> …).</div>` },
        { title: 'Add the items', html: itemsStep() },
        { title: 'Admins', html: adminStep() },
        { title: 'Start and check', html: `<ol>
            <li><b>Restart the whole server</b> the first time: the Christmas props are new files, and <code>ensure</code> alone does not send them to players who are already connected.</li>
            <li>The server console shows:${codebox(`[rklchristmas] framework: ${inst.fw} | inventory: ${inst.inv}`)}</li>
            <li>In game press <kbd>${esc(G.menu.key)}</kbd>: the Yule Almanac opens. The chip under your name says <i>Yuletide is here</i> while the season runs
              (${seasonText}). Outside the season: <code>/${esc(G.commands.panel)}</code> → <b>Overview</b> → <b>Force on</b>.</li>
            <li>Type <code>/${esc(G.commands.panel)}</code> → <b>Places</b> and put the gifts, the tree and the doors where you want them:
              <a href="#howto-put-the-gifts-doors-tree--on-my-map">how</a>.</li></ol>
            <p>Not working? → <a href="#faq">Problems &amp; fixes</a></p>` },
    ];
}
function renderSteps() {
    const list = steps();
    $('#steps').innerHTML = list.map((s, i) => `<li class="step ${inst.done.includes(i) ? 'done' : ''}" data-step="${i}">
        <button class="done-btn" data-done="${i}" aria-pressed="${inst.done.includes(i)}"><span class="box">${inst.done.includes(i) ? '✓' : ''}</span>${inst.done.includes(i) ? 'Done' : 'Mark done'}</button>
        <h3>${esc(s.title)}</h3>${s.html}</li>`).join('');
    const n = inst.done.length;
    $('#installBar').style.width = `${(n / list.length) * 100}%`;
    $('#installCount').textContent = n === list.length ? `All ${list.length} done. Merry Christmas! 🎄` : `${n} of ${list.length} done`;
}
$('#steps').addEventListener('click', (e) => {
    const b = e.target.closest('[data-done]'); if (!b) return;
    const i = Number(b.dataset.done);
    inst.done = inst.done.includes(i) ? inst.done.filter((x) => x !== i) : [...inst.done, i];
    store.set('done', inst.done); renderSteps();
    if (inst.done.length === 5) toast('Installed. Merry Christmas! 🎄');
});
$('#steps').addEventListener('input', (e) => {
    if (e.target.id !== 'aceGroup' && e.target.id !== 'aceWho') return;
    inst.group = $('#aceGroup').value; inst.who = $('#aceWho').value;
    store.set('group', inst.group); store.set('who', inst.who);
    const group = (inst.group || 'group.admin').trim();
    const lines = [`add_ace ${group} yuletide.admin allow`];
    if (inst.who.trim()) lines.push(`add_principal identifier.${inst.who.trim().replace(/^identifier\./, '')} ${group}`);
    const box = e.target.closest('.step').querySelector('.codebox');
    box.querySelector('code').textContent = lines.join('\n');
    box.querySelector('.copy').dataset.copy = lines.join('\n');
});
$('#installReset').addEventListener('click', () => { inst.done = []; store.set('done', []); renderSteps(); });
renderPicks(); renderSteps();

/* ---------------------------------------------------------------- guided tour */
const S = (x, y, t, d) => ({ x, y, t, d });
const SHOTS = [
    { id: 'almanac_profile', group: 'Players', label: 'Yule Almanac', w: 1280, h: 760, caption: `The Yule Almanac, every player's menu. It opens with ${G.menu.key} or /${G.menu.command}.`, spots: [
        S(11.7, 12.4, 'The Yule Almanac', `Opens with ${G.menu.key}, /${G.menu.command} or /${(G.menu.aliases || [])[0] || 'yule'}. Players can change the key in GTA settings → Key Bindings → FiveM.`),
        S(22.6, 23.2, 'Profile', 'Your Cheer, your rank and everything you did this season.'),
        S(22.6, 29.4, 'Advent', "The calendar: open today's door for a gift."),
        S(22.6, 35.6, 'Yule Tree', 'How far the whole server is with the Great Yule Tree, and the gift of every stage.'),
        S(22.6, 41.8, 'Leaderboard', 'The players with the most Cheer this season.'),
        S(22.6, 48, 'Milestones', 'Rewards unlocked by Cheer. A red dot on the page means one is waiting to be claimed.'),
        S(22.6, 54.1, 'Recipes', 'What the Yule Kitchen can cook and what each recipe needs.'),
        S(22.6, 60.3, 'Mischief', 'Every winter mischief and what it does to you.'),
        S(22.6, 66.5, 'Satchel', 'Only on servers without an inventory: your Christmas items, with a Use button.'),
        S(38.6, 27.6, 'Your card', 'The character name, as your framework knows it.'),
        S(34.6, 31.1, 'Season chip', `Says "Yuletide is here" while the season runs (${seasonText} unless the server changed it).`),
        S(60.9, 27.6, 'Cheer', 'The score of the event. Gifts, carols, cooking, ornaments, advent doors and the Long Night all give Cheer.'),
        S(80.7, 27.6, 'Rank', 'Your place on the leaderboard among every player of this season.'),
        S(58.4, 51.4, 'Your season', 'Gifts opened, hexed gifts, carols, bakes, things gathered, ornaments hung, doors, Frostbitten and bosses.'),
        S(58.4, 69.5, 'Next Long Night', `When the next boss night starts, in server time (by default ${G.night.schedule.join(' and ')}).`),
        S(80.4, 12.4, 'Cheer at a glance', 'Your Cheer stays in the corner on every page.'),
        S(89.1, 12.4, 'Close', 'Or press ESC.'),
    ] },
    { id: 'almanac_advent', group: 'Players', label: 'Advent', w: 1280, h: 760, caption: 'The Advent Calendar page.', spots: [
        S(86.5, 22.2, 'Today', 'The calendar follows the server date. Admins can pretend it is another day to test it.'),
        S(32.8, 33.7, 'An opened door', 'Shows what it gave you.'),
        S(45.6, 45.5, 'A missed day', 'Past doors can still be opened (catch-up), unless the server turned that off.'),
        S(71.3, 45.5, "Today's door", 'Click it to open it. Every door gives its own gift and some Cheer.'),
        S(84.1, 45.5, 'A future door', 'Locked until its day comes.'),
    ] },
    { id: 'almanac_tree', group: 'Players', label: 'Yule Tree', w: 1280, h: 760, caption: 'The Great Yule Tree page: one tree for the whole server.', spots: [
        S(36.9, 33.8, 'Ornaments on the tree', 'Every player of the server together. Hang Yule Ornaments at the tree with E.'),
        S(58.1, 33.8, 'Hung by you', `Hang at least ${(setting('Tree.MinDonated') || { default: '1' }).default} to share the gifts of every stage.`),
        S(79.4, 33.8, 'Stage', 'How many stages the server has reached. Each one lights the tree up more.'),
        S(58.1, 43.5, 'Progress', 'How far it is to the next stage.'),
        S(58.1, 54.2, 'A reached stage', 'Its gift went to every player who helped.'),
        S(84.8, 54.2, 'Claimed', 'You got this gift.'),
        S(58.1, 77.3, 'A stage still to come', 'The ornaments it needs, and its gift.'),
    ] },
    { id: 'kitchen', group: 'Players', label: 'Yule Kitchen', w: 1280, h: 760, caption: 'The Yule Kitchen: press E at a kitchen.', spots: [
        S(20.6, 24.6, 'The recipe you picked', 'Click a recipe on the left to see what it makes and needs.'),
        S(30.7, 24.6, 'Ready to cook', 'A green dot means you carry everything it needs.'),
        S(20.6, 33.7, 'Another recipe', 'Recipes you cannot cook yet are dimmed.'),
        S(62.6, 31.6, 'The treat', 'What it is and what it does when you use it.'),
        S(57.4, 67.9, 'Ingredients', 'What you have and what you need. Gather them at the bushes, or find them in gifts.'),
        S(62.6, 81.9, 'Bake', 'Starts the stirring mini-game: press SPACE while the spoon is in the gold zone. Too many misses and you get a Burnt Cookie.'),
    ] },
    { id: 'hud', group: 'Players', label: 'On screen', w: 1920, h: 1080, caption: 'During play (here in the middle of a Long Night).', spots: [
        S(89, 5.5, 'Messages', 'Cheer earned, items received, things gathered.'),
        S(89, 12.7, 'Mischief warning', 'A villager cursed you. The effect shows on the left until it wears off.'),
        S(50, 7.8, 'Boss health', `The health of ${G.night.boss} in the Long Night.`),
        S(50, 23.8, 'Banners', 'The big moments: a Long Night falling, the boss arriving, victory.'),
        S(8.4, 36.7, 'Active effects', 'Mischief (red) and treats (green), each with the time left.'),
        S(92.1, 47.1, 'Long Night', 'The zone, the wave, the foes left and the time left.'),
        S(94, 71.9, 'Cheer', 'Pops up when your Cheer changes.'),
        S(50, 84.6, 'Press E', 'What E does here: unwrap, sing, cook, gather, hang an ornament.'),
    ] },
    { id: 'carol', group: 'Players', label: 'Caroling', w: 1160, h: 440, caption: 'Caroling: press E at a carol door.', spots: [
        S(49.5, 30.3, 'The door', 'Who you sing for.'),
        S(49.5, 36, 'The song', 'Picked at random. Each has its own rhythm.'),
        S(84.5, 32.8, 'Score', 'Notes hit, and how many a good carol needs.'),
        S(20.9, 58.3, 'The bell', 'Hit the note when it reaches the bell.'),
        S(50, 58.3, 'The notes', 'They slide towards the bell.'),
        S(15.9, 81.5, 'SPACE', 'Press it when a note is on the bell.'),
        S(86.6, 81.5, 'How you did', 'A good carol: the villager gives a treat. A sour one: a snowball in the face and a winter mischief.'),
    ] },
    { id: 'admin_overview', group: 'Admins', label: 'Admin: Overview', w: 1440, h: 840, caption: `The admin panel (/${G.commands.panel}), Overview page.`, spots: [
        S(17.6, 24.5, 'Overview', 'The live switches of the event.'),
        S(17.6, 29.6, 'Places', 'Put every gift spot, door, kitchen, bush, the tree and the Long Night zones on your map.'),
        S(17.6, 34.7, 'Decorations', 'Dress the map for Christmas with the mouse.'),
        S(17.6, 39.5, 'Rules', `The settings pages: ${G.settings.reduce((n, g) => n + g.rows.length, 0)} settings in all.`),
        S(17.6, 48.6, 'A settings page', 'A red dot next to a page means you changed something there.'),
        S(83.8, 11.2, 'Season', 'Shows whether the season is running right now.'),
        S(34.7, 32.3, 'By date · Force on · Force off', 'Follow the start and end dates, or switch the event on or off right now.'),
        S(61.1, 32, 'Snow on the ground', 'Snow on every road and roof for every player.'),
        S(36.4, 47.6, 'Long Night zone', 'Where to start it (or a random zone).'),
        S(52.4, 47.6, 'Start', 'Start the Long Night now. Everyone is warned first.'),
        S(67.6, 47.6, 'Deal the gifts again', 'New places, new frost-hexed gifts.'),
        S(27.8, 63.5, 'Add ornaments', 'Push the Great Yule Tree along for an event.'),
        S(52.4, 63.5, 'Empty', 'Empty the tree. Buttons that throw something away ask once: click again within 3 seconds.'),
        S(62.4, 63.5, 'Pretend it is this day', 'Test the advent calendar on any day. Only the calendar changes, not the server clock.'),
        S(50.4, 75.9, 'A player', 'Pick anyone online.'),
        S(86.9, 75.9, 'Apply', 'Give Cheer, or take it with a minus number.'),
        S(91, 11.2, 'Close', 'Or press ESC.'),
    ] },
    { id: 'admin_places', group: 'Admins', label: 'Admin: Places', w: 1440, h: 840, caption: 'The Places page: every kind of spot is one line.', spots: [
        S(87.8, 18.6, 'Show every spot', 'Draws a coloured marker with a name and number on every spot, so you can walk around and check them.'),
        S(31.4, 29.1, 'The kind of spot', 'Gift spot, carol door, Yule Kitchen, snow pile, the three bushes, the tree, Long Night zone.'),
        S(45.6, 29.1, 'Where they come from', '"from the config file" (still the sample spots) or "placed in game".'),
        S(57.8, 29.1, 'Place with the mouse', 'The panel closes; aim and left-click to place. Backspace when done.'),
        S(70.3, 29.1, 'Add where I stand', 'A spot at your feet, facing the way you face.'),
        S(81.2, 29.1, 'Remove nearest', 'Removes the spot of that kind closest to you.'),
        S(88.5, 29.1, 'List', 'Every spot with its distance from you.'),
        S(32.7, 93.8, 'A spot in the list', 'Its number and how far away it is.'),
        S(36.8, 93.8, 'Go', 'Teleport there.'),
        S(39.5, 93.8, '×', 'Remove that spot.'),
        S(72.3, 69.8, 'The tree moves', 'There is one Great Yule Tree: placing it moves it. The ornaments stay.'),
        S(51.2, 83.9, 'Zone radius', 'How big the Long Night fight area is, 20 to 300 m.'),
        S(60.1, 83.9, 'Zone name', 'Players see it: "The Long Night falls on Market Square".'),
        S(72.4, 83.9, 'Then place it', 'Type the radius and name first, then click the centre with the mouse.'),
    ] },
    { id: 'admin_decor', group: 'Admins', label: 'Admin: Decorations', w: 1440, h: 840, caption: 'The Decorations page. Decorations only stand while the season runs.', spots: [
        S(84.5, 27.2, 'On / off', 'Every decoration at once.'),
        S(81.1, 34.2, 'Seen from', 'How far away players see them. Lower is lighter for big servers.'),
        S(38.9, 43.8, 'Search', 'Find a model by name.'),
        S(57.5, 48.3, 'Categories', 'Filter the list.'),
        S(32, 53.9, 'The pack\'s props', 'The 8 Christmas props of the pack: tree, wreath, candy cane lamp, frost brazier, gift piles, snow pile, wassail cart.'),
        S(32, 67.1, 'GTA props', 'Winter props from the game itself.'),
        S(69.9, 43.8, 'Any model', 'Any prop of your server works: type its model name here …'),
        S(88.5, 43.8, 'Place it', '… and click to place it with the mouse.'),
        S(31.9, 91.4, 'Placed', 'Every decoration you placed, with Go and ×.'),
        S(87.7, 86.6, 'Remove all', 'Clears the map (click twice).'),
    ] },
    { id: 'admin_gifts', group: 'Admins', label: 'Admin: a settings page', w: 1440, h: 840, caption: 'A settings page (Gift Hunt). Every page works the same way.', spots: [
        S(17.6, 48.6, 'The page', 'Each activity has its own page under Rules.'),
        S(84.5, 21.9, 'On / off', 'Every page starts with its switch: off, and the activity disappears for every player at once.'),
        S(49.5, 29.8, 'What it does', 'Every setting says what it does in plain words.'),
        S(78.3, 28.5, 'Choice buttons', 'Click one. Saved at once.'),
        S(81.1, 34.1, 'Numbers', 'Type a number (then Enter) or use − and +. A value out of range is set to the nearest allowed one.'),
        S(85.3, 34.1, '+', 'One step up.'),
        S(79.2, 44, 'Chances', 'A slider with the % next to it.'),
        S(84.5, 77.7, 'Switches', 'Click to flip. A changed setting gets a gold diamond and a ↶ reset arrow.'),
        S(57.5, 85.2, 'Sections', 'Each page is split into sections.'),
    ] },
    { id: 'admin_loot', group: 'Admins', label: 'Admin: a loot list', w: 1440, h: 840, caption: 'A list editor (the loot of every gift). Lists save when you click Save.', spots: [
        S(32.9, 43.3, 'Gives', 'An item of the pack, Cash, Bank, or Other item… to type any item of your server.'),
        S(55.5, 43.3, 'Chance %', 'In this kind of list every row is rolled on its own. 100 = always.'),
        S(67.4, 43.3, 'Min', 'The fewest it gives.'),
        S(79.3, 43.3, 'Max', 'The most it gives. The amount is random between the two.'),
        S(89.3, 43.3, '×', 'Remove the row.'),
        S(32.9, 63.3, 'Money', 'Cash or Bank rows give money instead of an item.'),
        S(28.1, 68.1, '+ Add a row', 'Something new in the list.'),
        S(56.3, 73.4, 'Hexed gifts', 'Extra loot of a frost-hexed gift, added on top.'),
    ] },
    { id: 'placer', group: 'Admins', label: 'Admin: placing', w: 1040, h: 220, caption: 'The keys while placing with the mouse.', spots: [
        S(50, 49.8, 'What you place', 'The spot or decoration that follows your mouse, up to 80 m away.'),
        S(19.6, 63.6, 'Left mouse or E', 'Place it here. Keep clicking to place more.'),
        S(29.8, 63.6, 'Mouse wheel', 'Turn it. Hold Shift for small steps.'),
        S(45.5, 63.6, 'Page Up / Down', 'Raise or lower it: hang a lantern, put a wreath on a wall.'),
        S(63.9, 63.6, 'Delete', 'Remove the nearest spot of that kind (it turns red first).'),
        S(78.6, 63.6, 'Backspace', 'Done: the panel opens again. Right mouse works too.'),
    ] },
];
let shot = SHOTS[0], spotI = -1;
function renderTourPick() {
    let html = '', group = '';
    for (const s of SHOTS) {
        if (s.group !== group) { group = s.group; html += `<div class="group">For ${group.toLowerCase()}</div>`; }
        html += `<button class="thumb ${s === shot ? 'on' : ''}" data-shot="${s.id}"><img src="img/${s.id}.webp" alt="" loading="lazy" width="${s.w}" height="${s.h}"><span>${esc(s.label)}</span></button>`;
    }
    $('#tourPick').innerHTML = html;
}
function renderShot() {
    $('#shotImg').innerHTML = `<img src="img/${shot.id}.webp" alt="${esc(shot.caption)}" width="${shot.w}" height="${shot.h}">` +
        shot.spots.map((p, i) => `<button class="hot" style="left:${p.x}%;top:${p.y}%" data-spot="${i}" aria-label="${i + 1}: ${esc(p.t)}">${i + 1}</button>`).join('') +
        '<div class="bubble" id="bubble" hidden></div>';
    $('#shotCaption').textContent = shot.caption;
    $('#spotList').innerHTML = shot.spots.map((p, i) => `<li data-spot="${i}"><span class="n">${i + 1}</span><div><b>${esc(p.t)}</b><span>${esc(p.d)}</span></div></li>`).join('');
    setSpot(-1);
}
function setSpot(i) {
    spotI = i;
    $$('#shotImg .hot').forEach((h) => h.classList.toggle('on', Number(h.dataset.spot) === i));
    $$('#spotList li').forEach((li) => li.classList.toggle('on', Number(li.dataset.spot) === i));
    $('#spotCount').textContent = i < 0 ? `${shot.spots.length} parts` : `${i + 1} of ${shot.spots.length}`;
    const b = $('#bubble');
    if (i < 0) { b.hidden = true; return; }
    const p = shot.spots[i];
    b.hidden = false;
    b.innerHTML = `<b>${i + 1}. ${esc(p.t)}</b>${esc(p.d)}`;
    b.style.left = b.style.right = b.style.top = b.style.bottom = '';
    if (p.x > 55) b.style.right = `${100 - p.x + 3}%`; else b.style.left = `${p.x + 3}%`;
    if (p.y > 62) b.style.bottom = `${100 - p.y - 2}%`; else b.style.top = `${Math.max(2, p.y - 4)}%`;
    const li = $(`#spotList li[data-spot="${i}"]`);
    const list = $('.spot-list');
    if (li && list.scrollHeight > list.clientHeight) list.scrollTop = li.offsetTop - list.clientHeight / 2;
}
$('#tourPick').addEventListener('click', (e) => { const b = e.target.closest('[data-shot]'); if (!b) return; shot = SHOTS.find((s) => s.id === b.dataset.shot); renderTourPick(); renderShot(); });
$('#shotImg').addEventListener('click', (e) => { const h = e.target.closest('[data-spot]'); setSpot(h ? (Number(h.dataset.spot) === spotI ? -1 : Number(h.dataset.spot)) : -1); });
$('#spotList').addEventListener('click', (e) => { const li = e.target.closest('[data-spot]'); if (li) setSpot(Number(li.dataset.spot) === spotI ? -1 : Number(li.dataset.spot)); });
const step = (d) => setSpot((spotI + d + shot.spots.length + (spotI < 0 && d < 0 ? 1 : 0)) % shot.spots.length);
$('#spotPrev').addEventListener('click', () => step(-1));
$('#spotNext').addEventListener('click', () => step(1));
let tourVisible = false;
new IntersectionObserver((en) => { tourVisible = en[0].isIntersecting; }, { threshold: .35 }).observe($('#shot'));
document.addEventListener('keydown', (e) => {
    if (!tourVisible || e.target.closest('input, textarea') || !$('#searchDlg').hidden) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
});
renderTourPick(); renderShot();

/* ---------------------------------------------------------------- items */
const SPECIAL = ['yt_ornament', 'yt_mystery_gift', 'yt_burnt_cookie'];
const kind = (it) => SPECIAL.includes(it.name) ? 'Special' : it.uses.length && !it.usable ? 'Ingredients' : 'Treats';
const byName = Object.fromEntries(G.items.map((i) => [i.name, i]));
let itemFilter = 'All', itemQ = '', itemSel = 'yt_cocoa';
function renderItemFilter() {
    const cats = ['All', 'Ingredients', 'Treats', 'Special'];
    $('#itemFilter').innerHTML = cats.map((c) => `<button class="chip ${c === itemFilter ? 'on' : ''}" data-cat="${c}">${c}<small>${c === 'All' ? G.items.length : G.items.filter((i) => kind(i) === c).length}</small></button>`).join('');
}
function renderItems() {
    const ws = words(itemQ);
    const list = G.items.filter((i) => (itemFilter === 'All' || kind(i) === itemFilter) && hits(`${i.label} ${i.name} ${i.description} ${i.effect}`.toLowerCase(), ws));
    $('#itemGrid').innerHTML = list.length ? list.map((i) => {
        const k = kind(i);
        const badge = i.name === 'yt_burnt_cookie' ? '<em class="bad">oops</em>' : k === 'Ingredients' ? '<em class="ing">cook</em>' : i.usable ? '<em>use</em>' : '';
        return `<button class="item ${i.name === itemSel ? 'on' : ''}" data-item="${i.name}">${badge}<img src="${IMG(i.name)}" alt="" loading="lazy"><span>${esc(i.label)}</span></button>`;
    }).join('') : '<p class="empty-msg">No item matches.</p>';
}
function renderDetail() {
    const i = byName[itemSel];
    if (!i) return;
    const effect = i.effect ? `<div class="effect ${i.name === 'yt_burnt_cookie' ? 'bad' : ''}">${i.usable ? '<b>When used:</b> ' : ''}${esc(i.effect)}</div>` : '';
    const list = (arr) => arr.length ? `<ul>${arr.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : '<p class="muted">—</p>';
    $('#itemDetail').innerHTML = `<div class="head"><img src="${IMG(i.name)}" alt=""><div><h3>${esc(i.label)}</h3><div class="name">${esc(i.name)}</div></div></div>
        <p class="desc">${esc(i.description)}</p>${effect}
        <h4>Where to get it</h4>${list(i.sources)}
        ${i.uses.length ? `<h4>Goes into</h4>${list(i.uses)}` : ''}`;
}
function selectItem(name, scroll) {
    itemSel = name; renderItems(); renderDetail();
    if (scroll) {
        const el = innerWidth <= 1080 ? $('#itemDetail') : $('#items');
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
$('#itemFilter').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; itemFilter = b.dataset.cat; renderItemFilter(); renderItems(); });
$('#itemSearch').addEventListener('input', (e) => { itemQ = e.target.value; renderItems(); });
$('#itemGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-item]'); if (b) selectItem(b.dataset.item, innerWidth <= 1080); });
renderItemFilter(); renderItems(); renderDetail();

/* cooking planner */
const plan = Object.fromEntries(G.recipes.map((r) => [r.id, 0]));
plan.cocoa = 2; plan.peppermint = 1;
function renderRecipes() {
    $('#recipes').innerHTML = G.recipes.map((r) => `<div class="recipe ${plan[r.id] ? 'on' : ''}" style="--rc:${esc(r.color)}">
        <div class="top"><img src="${IMG(r.item)}" alt=""><div><b>${esc(r.label)}</b><small>${esc(byName[r.item] ? byName[r.item].effect : '')}</small></div></div>
        <div class="ings">${r.ingredients.map((g) => `<button class="ing" data-item="${g.item}" title="About ${esc(g.label)}"><img src="${IMG(g.item)}" alt="">${g.amount} × ${esc(g.label)}</button>`).join('')}</div>
        <div class="stepper"><button data-plan="${r.id}" data-d="-1" aria-label="One less">−</button><output>${plan[r.id]}</output><button data-plan="${r.id}" data-d="1" aria-label="One more">+</button><small>to cook${r.amount > 1 ? ` (makes ${r.amount} each)` : ''}</small></div>
    </div>`).join('');
    const need = {};
    let cooks = 0;
    for (const r of G.recipes) {
        if (!plan[r.id]) continue;
        cooks += plan[r.id];
        for (const g of r.ingredients) need[g.item] = (need[g.item] || 0) + g.amount * plan[r.id];
    }
    const rows = Object.entries(need).sort((a, b) => b[1] - a[1]);
    $('#shopping').innerHTML = `<h4>🧺 Shopping list</h4>${rows.length ? `<ul>${rows.map(([n, a]) => `<li><img src="${IMG(n)}" alt=""><div>${esc(byName[n].label)}<small>${esc(byName[n].sources[0] || '')}</small></div><b>${a}</b></li>`).join('')}</ul>
        <p class="muted">${cooks} ${cooks === 1 ? 'bake' : 'bakes'} at a Yule Kitchen.</p>` : '<p class="empty">Press + on a recipe to start a list.</p>'}`;
}
$('#recipes').addEventListener('click', (e) => {
    const b = e.target.closest('[data-plan]');
    if (b) { plan[b.dataset.plan] = Math.max(0, Math.min(20, plan[b.dataset.plan] + Number(b.dataset.d))); renderRecipes(); return; }
    const ing = e.target.closest('[data-item]');
    if (ing) selectItem(ing.dataset.item, true);
});
renderRecipes();

/* ---------------------------------------------------------------- season */
function ladder(el, rows, need, value, unit) {
    const nextI = rows.findIndex((r) => r[need] > value);
    el.innerHTML = rows.map((r, i) => `<li class="${r[need] <= value ? 'got' : i === nextI ? 'next' : ''}"><span class="need">${r[need]}</span>
        <div><b>${esc(r.label)}</b><span>${esc(r.rewards.join(' · ') || '—')}</span></div></li>`).join('');
    return nextI < 0 ? null : rows[nextI][need] - value;
}
const cheerMax = G.milestones[G.milestones.length - 1].cheer + 100;
const treeMax = G.stages[G.stages.length - 1].ornaments + 100;
$('#cheerSlider').max = cheerMax; $('#treeSlider').max = treeMax;
function renderMilestones() {
    const v = Number($('#cheerSlider').value);
    const left = ladder($('#ladder'), G.milestones, 'cheer', v);
    $('#cheerOut').textContent = `${v} Cheer`;
    $('#cheerOut').title = left === null ? 'Every milestone reached' : `${left} Cheer to the next milestone`;
}
function renderStages() {
    const v = Number($('#treeSlider').value);
    const left = ladder($('#stages'), G.stages, 'ornaments', v);
    $('#treeOut').textContent = `${v} ornaments`;
    const min = (setting('Tree.MinDonated') || { default: '1' }).default;
    $('#treeNote').textContent = (left === null ? 'The tree is complete! ' : `${left} more ornaments to the next stage. `) + `Players who hung at least ${min} get the gift of every stage reached.`;
}
$('#cheerSlider').addEventListener('input', renderMilestones);
$('#treeSlider').addEventListener('input', renderStages);
renderMilestones(); renderStages();

const opened = new Set(store.get('doors', []));
$('#advent').innerHTML = G.advent.map((a) => `<button class="door ${opened.has(a.day) ? 'open' : ''}" data-day="${a.day}" aria-label="Door ${a.day}">
    <div class="face"><span>${a.day}</span></div><div class="inside"><div><b>December ${a.day}</b>${esc(a.rewards.join(', '))}</div></div></button>`).join('');
$('#advent').addEventListener('click', (e) => {
    const d = e.target.closest('[data-day]'); if (!d) return;
    const day = Number(d.dataset.day);
    d.classList.toggle('open');
    if (d.classList.contains('open')) opened.add(day); else opened.delete(day);
    store.set('doors', [...opened]);
});

const n = G.night;
$('#nightLine').innerHTML = [
    ['📯', 'Warning', `${Math.round(n.announce / 60)} min before`],
    ...n.waves.map((c, i) => ['🧟', `Wave ${i + 1}`, `${c} Frostbitten`]),
    ['🐺', n.boss, 'the boss', 'boss'],
    ['🎁', 'Rewards', 'Cheer and loot for everyone who fought'],
].map(([i, b, s, c]) => `<div class="night-step ${c || ''}"><span class="ico">${i}</span><b>${esc(b)}</b><small>${esc(s)}</small></div>`).join('');
$('#nightText').innerHTML = `It falls by itself at <b>${n.schedule.map(esc).join('</b> and <b>')}</b> (server time), or when an admin starts it.
    A blizzard closes in on one zone of the map; players inside fight the waves and then drive off <b>${esc(n.boss)}</b> within
    <b>${Math.round(n.limit / 60)} minutes</b>. Admins can change the times, the waves and the boss, even use their own ped.`;

$('#mischief').innerHTML = G.mischief.map((m) => `<div class="mis"><b>${esc(m.label)}</b><small>${m.duration} s</small><p>${esc(m.description)}</p></div>`).join('');

/* ---------------------------------------------------------------- commands */
const C = G.commands;
const CMDS = [
    [`/${G.menu.command}`, `Open the Yule Almanac (or press ${G.menu.key}${(G.menu.aliases || []).map((a) => `, /${a}`).join('')}).`, true],
    [`/${C.coords}`, 'Copy your position, for config files.', true],
    [`/${C.panel}`, 'Open the admin panel.'],
    [`/${C.season} on`, 'Force the season on. off forces it off, auto follows the dates again.'],
    [`/${C.snow} on`, 'Snow on the ground for everyone (off removes it).'],
    [`/${C.night} start`, 'Start the Long Night now. Add a zone number to pick the place.'],
    [`/${C.night} stop`, 'Stop the Long Night.'],
    [`/${C.gifts} respawn`, 'Deal every gift again.'],
    [`/${C.tree} add 50`, 'Add 50 ornaments to the Great Yule Tree.'],
    [`/${C.tree} reset`, 'Empty the tree.'],
    [`/${C.advent} 24`, 'Test the advent calendar as if it were day 24.'],
    [`/${C.advent} off`, 'Back to the real date.'],
    [`/${C.cheer} 12 50`, 'Give player 12 fifty Cheer. A minus number takes Cheer away.'],
    [`/${C.edit}`, 'Show or hide every spot as a marker.'],
    [`/${C.add} gifts`, 'Add a gift spot where you stand.'],
    [`/${C.add} zones 120 Market Square`, 'Add a Long Night zone here: 120 m across, named Market Square.'],
    [`/${C.add} decor rkl_yule_tree`, 'Add a decoration where you stand.'],
    [`/${C.del} doors`, 'Remove the nearest carol door.'],
    [`/${C.reset} gifts`, "Back to the pack's sample gift spots."],
    [`/${C.goto_} tree 1`, 'Teleport to a spot (here: the tree).'],
];
$('#cmdGrid').innerHTML = CMDS.map(([c, d, all]) => `<button class="cmd" data-copy="${esc(c)}">${all ? '<em>every player</em>' : ''}<code>${esc(c)}</code><span>${esc(d)}</span></button>`).join('');
$('#kinds').innerHTML = 'Kinds of spots: ' + ['gifts', 'doors', 'kitchens', 'snow', 'frostberry', 'wintermint', 'pinecone', 'tree', 'zones', 'decor'].map((k) => `<code>${k}</code>`).join(' ');

/* ---------------------------------------------------------------- settings */
let setGroup = 'all', setQ = '';
function renderSetFilter() {
    $('#setFilter').innerHTML = `<button class="chip ${setGroup === 'all' ? 'on' : ''}" data-g="all">All</button>` +
        G.settings.map((g) => `<button class="chip ${setGroup === g.id ? 'on' : ''}" data-g="${g.id}">${esc(g.label)}<small>${g.rows.length}</small></button>`).join('');
}
function renderSettings() {
    const ws = words(setQ);
    let html = '', total = 0;
    for (const g of G.settings) {
        if (setGroup !== 'all' && g.id !== setGroup) continue;
        const rows = g.rows.filter((r) => hits(`${r.label} ${r.hint} ${r.section} ${r.path} ${r.default}`.toLowerCase(), ws));
        if (!rows.length) continue;
        total += rows.length;
        let section = null, body = '';
        for (const r of rows) {
            if (r.section !== section) { section = r.section; if (section) body += `<div class="set-section">${esc(section)}</div>`; }
            body += `<div class="set-row"><div><b>${mark(r.label, ws)}</b>${r.hint ? `<span class="hint">${mark(r.hint, ws)}</span>` : ''}</div>
                <div><span class="def">${esc(r.default)}</span><span class="rng">${esc(r.range)}</span></div>
                <div class="cfg"><code data-copy="Config.${esc(r.path)}" title="Click to copy">Config.${mark(r.path, ws)}</code><br>${esc(r.file)}</div></div>`;
        }
        const open = ws.length || setGroup !== 'all';
        html += `<details class="set-group" ${open ? 'open' : ''}><summary>${esc(g.label)}<small>${rows.length} ${rows.length === 1 ? 'setting' : 'settings'}</small></summary>${body}</details>`;
    }
    $('#setList').innerHTML = html || '<p class="empty-msg">No setting matches. Try another word.</p>';
}
$('#setFilter').addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (!b) return; setGroup = b.dataset.g; renderSetFilter(); renderSettings(); });
$('#setSearch').addEventListener('input', (e) => { setQ = e.target.value; renderSettings(); });
renderSetFilter(); renderSettings();

/* ---------------------------------------------------------------- how-to + problems */
let howGroup = 'All';
function accordion(el, list, ws, label) {
    el.innerHTML = list.length ? list.map((h) => `<details class="acc" id="${h.id}"><summary>${mark(h.title, ws)}${label ? `<small>${esc(label(h))}</small>` : ''}<a class="link" href="#${h.id}" title="Link to this answer">#</a></summary><div class="body">${h.html}</div></details>`).join('')
        : '<p class="empty-msg">Nothing matches. Try other words, or <a href="#faq">Problems &amp; fixes</a>.</p>';
    if (ws.length && list.length <= 3) $$('details', el).forEach((d) => { d.open = true; });
}
const howText = Object.fromEntries([...G.howto, ...G.faq].map((h) => [h.id, (h.title + ' ' + plain(h.html)).toLowerCase()]));
function renderHowto() {
    const ws = words($('#howtoSearch').value);
    const groups = ['All', ...new Set(G.howto.map((h) => h.group))];
    $('#howtoFilter').innerHTML = groups.map((g) => `<button class="chip ${g === howGroup ? 'on' : ''}" data-hg="${esc(g)}">${esc(g)}</button>`).join('');
    accordion($('#howtoList'), G.howto.filter((h) => (howGroup === 'All' || h.group === howGroup) && hits(howText[h.id], ws)), ws, (h) => h.group);
}
function renderFaq() {
    const ws = words($('#faqSearch').value);
    accordion($('#faqList'), G.faq.filter((h) => hits(howText[h.id], ws)), ws);
}
$('#howtoFilter').addEventListener('click', (e) => { const b = e.target.closest('[data-hg]'); if (!b) return; howGroup = b.dataset.hg; renderHowto(); });
$('#howtoSearch').addEventListener('input', renderHowto);
$('#faqSearch').addEventListener('input', renderFaq);
renderHowto(); renderFaq();

function openAnswer(id) {
    let el = document.getElementById(id);
    if (!el) {   // hidden by a filter: clear it
        if (id.startsWith('howto-')) { howGroup = 'All'; $('#howtoSearch').value = ''; renderHowto(); }
        if (id.startsWith('faq-')) { $('#faqSearch').value = ''; renderFaq(); }
        el = document.getElementById(id);
    }
    if (!el || !el.classList.contains('acc')) return false;
    el.open = true;
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
}
document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#howto-"], a[href^="#faq-"]');
    if (!a) return;
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    history.replaceState(null, '', '#' + id);
    openAnswer(id);
});
const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (/^(howto|faq)-/.test(id)) openAnswer(id); };
addEventListener('hashchange', fromHash);
setTimeout(fromHash, 60);

/* ---------------------------------------------------------------- doc links */
const DOCS = [
    ['README.md', 'Overview', 'The front page of the repository.'],
    ['docs/install.md', 'Install', 'The install steps as text.'],
    ['docs/playing.md', 'How to play', 'A page to share with your players.'],
    ['docs/admin-panel.md', 'Admin panel', 'Every page and button of /' + C.panel + '.'],
    ['docs/how-to.md', 'How do I …?', 'The step-by-step answers.'],
    ['docs/settings.md', 'Every setting', 'All settings in one table.'],
    ['docs/troubleshooting.md', 'Problems & fixes', 'The fixes as text.'],
    ['docs/developers.md', 'Developers', 'Exports, hooks, translations, saved data.'],
];
$('#docLinks').innerHTML = DOCS.map(([f, t, d]) => `<a href="${BLOB}${f}" target="_blank" rel="noopener"><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join('');

/* ---------------------------------------------------------------- global search */
const INDEX = [
    ...G.howto.map((h) => ({ type: 'How to', title: h.title, text: plain(h.html), go: () => openAnswer(h.id) })),
    ...G.faq.map((h) => ({ type: 'Problem', title: h.title, text: plain(h.html), go: () => openAnswer(h.id) })),
    ...G.items.map((i) => ({ type: 'Item', title: i.label, text: `${i.effect} ${i.description} ${i.sources.join(' ')}`, go: () => selectItem(i.name, true) })),
    ...CMDS.map(([c, d]) => ({ type: 'Command', title: c, text: d, go: () => { $('#commands').scrollIntoView({ behavior: 'smooth' }); copy(c); } })),
    ...G.settings.flatMap((g) => g.rows.map((r) => ({ type: 'Setting', title: r.label, text: `${g.label}${r.section ? ' · ' + r.section : ''} · ${r.hint} · starts at ${r.default}`,
        go: () => { setGroup = g.id; setQ = r.label; $('#setSearch').value = r.label; renderSetFilter(); renderSettings(); $('#settings').scrollIntoView({ behavior: 'smooth' }); } }))),
    ...[['Install', '#install'], ['Try it live', '#live'], ['Guided tour', '#tour'], ['Items & recipes', '#items'], ['Cooking planner', '#recipes'], ['The season', '#season'],
        ['Advent Calendar', '#advent'], ['Milestones', '#ladder'], ['The Long Night', '#nightLine'], ['Winter Mischief', '#mischief'], ['Commands', '#commands'], ['Every setting', '#settings']]
        .map(([t, h]) => ({ type: 'Page', title: t, text: '', go: () => document.querySelector(h).scrollIntoView({ behavior: 'smooth', block: 'center' }) })),
];
INDEX.forEach((x) => { x.t = x.title.toLowerCase(); x.all = (x.title + ' ' + x.text).toLowerCase(); });
let results = [], resI = 0;
function search(q) {
    const ws = words(q);
    if (!ws.length) { results = INDEX.filter((x) => x.type === 'Page'); }
    else {
        results = INDEX.filter((x) => hits(x.all, ws))
            .map((x) => ({ x, s: (hits(x.t, ws) ? 10 : 0) + (x.t.startsWith(ws[0]) ? 5 : 0) + ({ Page: 4, 'How to': 3, Problem: 3, Item: 2, Command: 2, Setting: 0 }[x.type]) }))
            .sort((a, b) => b.s - a.s).slice(0, 14).map((r) => r.x);
    }
    resI = 0;
    $('#searchResults').innerHTML = results.length ? results.map((r, i) => `<li role="option" data-r="${i}" class="${i === 0 ? 'on' : ''}"><small>${r.type}</small><div><b>${mark(r.title, ws)}</b>${r.text ? `<span>${esc(r.text.slice(0, 140))}</span>` : ''}</div></li>`).join('')
        : '<li class="empty-msg" style="display:block">Nothing found. Try fewer words.</li>';
}
function openSearch() { $('#searchDlg').hidden = false; const i = $('#searchInput'); i.value = ''; search(''); setTimeout(() => i.focus(), 10); }
function closeSearch() { $('#searchDlg').hidden = true; }
function pick(i) { const r = results[i]; if (!r) return; closeSearch(); setTimeout(r.go, 30); }
$('#searchOpen').addEventListener('click', openSearch);
$('#searchInput').addEventListener('input', (e) => search(e.target.value));
$('#searchDlg').addEventListener('click', (e) => { if (e.target.id === 'searchDlg') closeSearch(); const li = e.target.closest('[data-r]'); if (li) pick(Number(li.dataset.r)); });
document.addEventListener('keydown', (e) => {
    const dlgOpen = !$('#searchDlg').hidden;
    if (!dlgOpen && (e.key === '/' || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) && !e.target.closest('input, textarea')) { e.preventDefault(); openSearch(); return; }
    if (!dlgOpen) return;
    if (e.key === 'Escape') closeSearch();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        resI = (resI + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
        $$('#searchResults li').forEach((li, i) => li.classList.toggle('on', i === resI));
        const on = $('#searchResults li.on'); if (on) on.scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter') { e.preventDefault(); pick(resI); }
});
})();
