'use strict';
/* ==========================================================================
   Yuletide - admin panel (/ytadmin) and the mouse placement hint.
   Loaded after app.js and uses its helpers ($, $$, esc, fmt, icon, post, imgTag, Sfx).

   The pages are drawn from the data the game sends:
     groups  every settings page: fields with value / default / changed
     kinds   the columns of every kind of list
     places  every location type with its spots
     state   season, tree, night, advent, players
   Nothing here is trusted by the server; it checks the admin and every value again.
   ========================================================================== */

const clone = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
const PLACE_COLORS = { gifts: '#ffbe46', doors: '#ff5a5a', kitchens: '#ff963c', snow: '#ebf5ff', tree: '#5aff8c', zones: '#5aaaff', decor: '#ff78dc' };

const Placer = {
    show(data) {
        const el = $('#placer');
        if (!data) { el.classList.add('hidden'); return; }
        $('#placer-title').textContent = data.title || '';
        $('#placer-model').textContent = data.model || '';
        $('#placer-turn').classList.toggle('hidden', !data.turn);
        $('#placer-lift').classList.toggle('hidden', !data.lift);
        $('#placer-warn').classList.toggle('hidden', !data.missing);
        el.classList.remove('hidden');
    },
};

const Admin = {
    data: null, tab: 'overview', lists: {}, dirty: {}, openSpots: {}, decor: { cat: 'All', q: '' }, toastT: null,

    /* ---------- open / update ---------- */
    open(data) {
        this.lists = {}; this.dirty = {};
        this.data = data;
        if (data.tab) this.tab = data.tab;
        const panel = $('#admin');
        clearTimeout(panel._hideT);
        panel.classList.remove('hidden', 'out');
        Sfx.play('open');
        this.render();
    },
    update(data, keepLists) {
        if (!data) return;
        if (!keepLists) { this.lists = {}; this.dirty = {}; }
        data.tab = undefined;
        this.data = data;
        this.render();
    },
    setTab(tab) { this.tab = tab; this.render(true); Sfx.play('click'); },
    toast(text, bad) {
        const el = $('#ad-toast');
        if (!text) return;
        el.textContent = text;
        el.classList.toggle('bad', !!bad);
        el.classList.add('on');
        clearTimeout(this.toastT);
        this.toastT = setTimeout(() => el.classList.remove('on'), 2600);
    },
    field(path) {
        for (const g of this.data.groups) for (const f of g.fields) if (f.path === path) { f.group = g.id; return f; }
        return null;
    },
    itemLabel(name) {
        const it = this.data.items.find((i) => i.name === name);
        return it ? it.label : name;
    },

    /* ---------- frame ---------- */
    render(resetScroll) {
        const d = this.data;
        if (!d) return;
        const tabs = [
            { group: 'Realm' },
            { id: 'overview', label: 'Overview', icon: 'crown' },
            { id: 'places', label: 'Places', icon: 'pin' },
            { id: 'decor', label: 'Decorations', icon: 'ornament' },
            { group: 'Rules' },
            ...d.groups.filter((g) => g.id !== 'decor').map((g) => ({ id: `g:${g.id}`, label: g.label, icon: g.icon, ping: g.fields.some((f) => f.changed) })),
        ];
        if (!tabs.some((t) => t.id === this.tab)) this.tab = 'overview';
        $('#ad-tabs').innerHTML = tabs.map((t) => t.group
            ? `<div class="tab-group">${esc(t.group)}</div>`
            : `<button data-atab="${esc(t.id)}" class="${t.id === this.tab ? 'active' : ''} ${t.ping ? 'ping' : ''}"><i data-icon="${esc(t.icon)}"></i><span>${esc(t.label)}</span></button>`).join('');

        const s = d.state.season;
        const chip = $('#ad-season');
        chip.className = `ad-chip ${s.active ? 'on' : 'off'}`;
        chip.textContent = s.active ? 'Season active' : 'Season off';

        const content = $('#ad-content');
        const scroll = resetScroll ? 0 : content.scrollTop;
        let html;
        if (this.tab === 'overview') html = this.pageOverview(d);
        else if (this.tab === 'places') html = this.pagePlaces(d);
        else if (this.tab === 'decor') html = this.pageDecor(d);
        else html = this.pageGroup(d.groups.find((g) => `g:${g.id}` === this.tab));
        content.innerHTML = html;
        content.scrollTop = scroll;
        hydrateIcons($('#admin'));
    },

    /* ---------- overview ---------- */
    pageOverview(d) {
        const st = d.state;
        const seg = (cur, name, opts) => `<div class="seg">${opts.map(([v, l]) => `<button data-act="${name}" data-a="${v}" class="${cur === v ? 'on' : ''}">${l}</button>`).join('')}</div>`;
        const k = st.night;
        const live = k.status !== 'idle';
        const zones = k.zones.map((z, i) => `<option value="${i + 1}">${i + 1}. ${esc(z)}</option>`).join('');
        const players = st.players.map((p) => `<option value="${p.id}">[${p.id}] ${esc(p.name)}</option>`).join('');
        const snow = this.field('Ambience.GroundSnow');
        return `
            <div class="section-title">Overview</div>
            <div class="ad-grid">
                <div class="card ad-card">
                    <h3><i data-icon="snowflake"></i>Season</h3>
                    <p>${st.season.active ? 'The event is <b>running</b>.' : 'The event is <b>off</b>.'} By the dates it would be <b>${st.season.byDate ? 'on' : 'off'}</b>.</p>
                    <div class="ad-row">${seg(st.season.mode, 'season', [['auto', 'By date'], ['on', 'Force on'], ['off', 'Force off']])}</div>
                </div>
                <div class="card ad-card">
                    <h3><i data-icon="snowflake"></i>Snow on the ground</h3>
                    <p>For every player while the season runs.</p>
                    <div class="ad-row"><label class="switch"><input type="checkbox" data-path="Ambience.GroundSnow" ${snow && snow.value ? 'checked' : ''}><span class="track"></span></label></div>
                </div>
                <div class="card ad-card">
                    <h3><i data-icon="moon"></i>The Long Night</h3>
                    <p>${live ? `<b>${esc(k.status)}</b> at ${esc(k.label || '')}` : 'Not running.'}</p>
                    <div class="ad-row">
                        <select class="inp grow" id="ad-zone"><option value="">Random zone</option>${zones}</select>
                        ${live ? '<button class="btn danger" data-act="nightStop">Stop</button>' : '<button class="btn" data-act="nightStart" data-from="#ad-zone">Start</button>'}
                    </div>
                </div>
                <div class="card ad-card">
                    <h3><i data-icon="gift"></i>Gift Hunt</h3>
                    <p><b>${d.places.find((p) => p.name === 'gifts').spots.length}</b> gift spots on the map.</p>
                    <div class="ad-row"><button class="btn wood" data-act="giftsRespawn">Deal every gift again</button></div>
                </div>
                <div class="card ad-card">
                    <h3><i data-icon="tree"></i>Great Yule Tree</h3>
                    <p><b>${fmt(st.tree.total)}</b> ornaments, stage <b>${st.tree.stage} / ${st.tree.stages}</b>.</p>
                    <div class="ad-row">
                        <input class="inp" type="number" id="ad-tree" value="25" min="1" max="100000">
                        <button class="btn wood" data-act="treeAdd" data-from="#ad-tree">Add ornaments</button>
                        <span class="grow"></span>
                        <button class="btn danger" data-act="treeReset" data-confirm="Empty the tree?">Empty</button>
                    </div>
                </div>
                <div class="card ad-card">
                    <h3><i data-icon="calendar"></i>Advent Calendar</h3>
                    <p>Today is door <b>${st.advent.today}</b> of ${st.advent.days}${st.advent.testing ? ' <b>(test day)</b>' : ''}.</p>
                    <div class="ad-row">
                        <input class="inp" type="number" id="ad-day" value="${Math.max(1, Math.min(st.advent.days, st.advent.today || 1))}" min="0" max="${st.advent.days + 1}">
                        <button class="btn wood" data-act="advent" data-from="#ad-day">Pretend it is this day</button>
                        <span class="grow"></span>
                        ${st.advent.testing ? '<button class="btn wood" data-act="advent" data-a="off">Real date</button>' : ''}
                    </div>
                </div>
                <div class="card ad-card" style="grid-column: span 2">
                    <h3><i data-icon="cheer"></i>Give or take Cheer</h3>
                    <div class="ad-row">
                        <select class="inp grow" id="ad-player">${players}</select>
                        <input class="inp" type="number" id="ad-cheer" value="10" min="-1000000" max="1000000">
                        <button class="btn wood" data-act="cheer" data-from="#ad-player" data-from2="#ad-cheer">Apply</button>
                    </div>
                </div>
            </div>
            <p class="section-sub" style="margin-top:14px">rklchristmas ${esc(st.version || '')} · ${esc(st.framework)} · inventory: ${esc(st.inventory)} · changes are saved at once and reach every player without a restart.</p>`;
    },

    /* ---------- places ---------- */
    pagePlaces(d) {
        const rows = d.places.filter((p) => p.name !== 'decor').map((p) => {
            const custom = d.state.custom[p.name];
            const open = this.openSpots[p.name];
            const zone = p.radius ? `
                <input class="inp" type="number" id="zr-${p.name}" value="${p.radius}" min="20" max="300" title="Radius">
                <input class="inp" type="text" id="zn-${p.name}" placeholder="Zone name" maxlength="40" style="width:150px">` : '';
            const spots = open ? `<div class="spots">${p.spots.map((s) => `
                <div class="spot"><span class="s-name">${s.i}${s.label ? `. ${esc(s.label)}` : ''}${s.r ? ` (${Math.round(s.r)} m)` : ''}</span><span class="s-dist">${fmt(s.d)} m</span>
                    <button class="btn wood small" data-act="goto_" data-a="${p.name}" data-b="${s.i}">Go</button>
                    ${p.single ? '' : `<button class="x-row" data-loc="del" data-name="${p.name}" data-a="${s.i}"><i data-icon="close"></i></button>`}
                </div>`).join('') || '<span class="section-sub">No spots.</span>'}</div>` : '';
            return `
                <div class="card place">
                    <div class="place-top">
                        <span class="dot" style="background:${PLACE_COLORS[p.name] || '#96dcff'}"></span>
                        <span class="nm">${esc(p.label)}</span>
                        <span class="ct">${p.spots.length}</span>
                        <span class="src ${custom ? 'custom' : ''}">${custom ? 'placed in game' : 'from the config file'}</span>
                        ${zone}
                        <button class="btn small" data-place="${p.name}">${p.single ? 'Move with the mouse' : 'Place with the mouse'}</button>
                        <button class="btn wood small" data-loc="addHere" data-name="${p.name}">${p.single ? 'Move here' : 'Add where I stand'}</button>
                        ${p.single ? '' : `<button class="btn wood small" data-loc="delNear" data-name="${p.name}">Remove nearest</button>`}
                        <button class="btn wood small" data-spots="${p.name}">${open ? 'Hide list' : 'List'}</button>
                        ${custom ? `<button class="btn danger small" data-loc="reset" data-name="${p.name}" data-confirm="Back to the spots of the config file?">Reset</button>` : ''}
                    </div>
                    ${spots}
                </div>`;
        }).join('');
        return `
            <div class="ad-head">
                <div class="section-title">Places</div>
                <span>Show every spot in the world</span>
                <label class="switch"><input type="checkbox" id="ad-markers" ${d.markers ? 'checked' : ''}><span class="track"></span></label>
            </div>
            <p class="section-sub" style="margin-top:6px">Place with the mouse: the window closes, aim at the ground, click. It comes back when you press Backspace.</p>
            ${rows}`;
    },

    /* ---------- decorations ---------- */
    pageDecor(d) {
        const group = d.groups.find((g) => g.id === 'decor');
        const place = d.places.find((p) => p.name === 'decor');
        const cats = ['All', ...Array.from(new Set(d.palette.map((m) => m.category))).sort()];
        if (!cats.includes(this.decor.cat)) this.decor.cat = 'All';
        const q = this.decor.q.toLowerCase();
        const models = d.palette.filter((m) => (this.decor.cat === 'All' || m.category === this.decor.cat)
            && (!q || m.label.toLowerCase().includes(q) || m.model.toLowerCase().includes(q)));
        return `
            <div class="section-title">Decorations</div>
            <p class="section-sub">Dress the map for the season. Pick a model, aim, click. Everything placed here only stands while the season runs.</p>
            ${group ? group.fields.map((f) => this.fieldHtml(f)).join('') : ''}
            <div class="field-head"><div class="section-title">Pick a model to place</div></div>
            <div class="decor-tools">
                <input class="inp" type="text" id="ad-dq" placeholder="Search a model" value="${esc(this.decor.q)}">
                <input class="inp" type="text" id="ad-dmodel" placeholder="or type any model name (prop_...)" maxlength="64">
                <button class="btn small" data-decor-custom>Place it</button>
            </div>
            <div class="cats">${cats.map((c) => `<button data-cat="${esc(c)}" class="${c === this.decor.cat ? 'on' : ''}">${esc(c)}</button>`).join('')}</div>
            <div class="models">${models.map((m) => `<button class="model" data-decor="${esc(m.model)}"><b>${esc(m.label)}</b><small>${esc(m.model)}</small></button>`).join('')
                || '<span class="section-sub">No model matches.</span>'}</div>
            <div class="ad-head">
                <div class="section-title">Placed (${place.spots.length})</div>
                ${place.spots.length ? '<button class="btn danger small" data-loc="clear" data-name="decor" data-confirm="Remove every decoration?">Remove all</button>' : ''}
            </div>
            <div class="spots" style="max-height:none">${place.spots.map((s) => `
                <div class="spot"><span class="s-name">${s.i}. ${esc(s.model || '')}</span><span class="s-dist">${fmt(s.d)} m</span>
                    <button class="btn wood small" data-act="goto_" data-a="decor" data-b="${s.i}">Go</button>
                    <button class="x-row" data-loc="del" data-name="decor" data-a="${s.i}"><i data-icon="close"></i></button>
                </div>`).join('') || '<span class="section-sub">Nothing placed yet.</span>'}</div>`;
    },

    /* ---------- settings pages ---------- */
    pageGroup(g) {
        if (!g) return '';
        const changed = g.fields.filter((f) => f.changed).length;
        return `
            <div class="ad-head">
                <div class="section-title">${esc(g.label)}</div>
                ${changed ? `<button class="btn danger small" data-reset="group:${esc(g.id)}" data-confirm="Put every setting of this page back to the config file?">Reset this page (${changed})</button>` : ''}
            </div>
            ${g.fields.map((f) => this.fieldHtml(f)).join('')}`;
    },
    fieldHtml(f) {
        if (f.type === 'header') return `<div class="field-head"><div class="section-title">${esc(f.label)}</div></div>`;
        if (f.type === 'list') return this.listHtml(f);
        const p = esc(f.path);
        let ctl = '';
        if (f.type === 'bool') {
            ctl = `<label class="switch"><input type="checkbox" data-path="${p}" ${f.value ? 'checked' : ''}><span class="track"></span></label>`;
        } else if (f.type === 'int' || f.type === 'float') {
            const step = f.type === 'int' ? 1 : (f.step || 0.1);
            ctl = `<div class="num"><button data-step="-${step}" data-for="${p}">−</button>
                <input class="inp" type="number" data-path="${p}" value="${f.value}" min="${f.min}" max="${f.max}" step="${step}">
                <button data-step="${step}" data-for="${p}">+</button><span class="unit">${esc(f.unit || '')}</span></div>`;
        } else if (f.type === 'chance') {
            const pct = Math.round((f.value || 0) * 100);
            ctl = `<input type="range" min="0" max="100" value="${pct}" data-path="${p}" data-chance><output>${pct}%</output>`;
        } else if (f.type === 'text') {
            ctl = `<input class="inp" type="text" data-path="${p}" value="${esc(f.value ?? '')}" maxlength="${f.max || 40}" style="width:240px" spellcheck="false">`;
        } else if (f.type === 'item') {
            ctl = this.itemSelect(f.value, `data-path="${p}"`);
        } else if (f.type === 'select') {
            ctl = f.options.length <= 4
                ? `<div class="seg">${f.options.map((o) => `<button data-path="${p}" data-value="${esc(o)}" class="${o === f.value ? 'on' : ''}">${esc(o === '' ? 'none' : o)}</button>`).join('')}</div>`
                : `<select class="inp" data-path="${p}">${f.options.map((o) => `<option value="${esc(o)}" ${o === f.value ? 'selected' : ''}>${esc(o === '' ? '(none)' : o)}</option>`).join('')}</select>`;
        }
        return `
            <div class="field ${f.changed ? 'changed' : ''}" data-field="${p}">
                <div class="f-name"><b>${esc(f.label)}</b>${f.hint ? `<small>${esc(f.hint)}</small>` : ''}</div>
                <div class="f-ctl">${ctl}</div>
                <button class="f-reset" data-reset="${p}" title="Back to the config file"><i data-icon="undo"></i></button>
            </div>`;
    },
    /** A dropdown of the pack's items, plus "other" for any item of the server. */
    itemSelect(value, attrs) {
        const known = this.data.items.some((i) => i.name === value);
        return `<select class="inp" ${attrs}>${this.data.items.map((i) => `<option value="${esc(i.name)}" ${i.name === value ? 'selected' : ''}>${esc(i.label)}</option>`).join('')}
            ${known ? '' : `<option value="${esc(value ?? '')}" selected>${esc(value || '(none)')}</option>`}</select>`;
    },

    /* ---------- list editors ---------- */
    work(f) {
        if (!(f.path in this.lists)) this.lists[f.path] = clone(f.value) || [];
        return this.lists[f.path];
    },
    listHtml(f) {
        const rows = this.work(f);
        const dirty = !!this.dirty[f.path];
        return `
            <div class="field list ${f.changed ? 'changed' : ''}" data-field="${esc(f.path)}" data-list="${esc(f.path)}">
                <div class="list-top">
                    <div class="f-name"><b>${esc(f.label)}</b>${f.hint ? `<small>${esc(f.hint)}</small>` : ''}</div>
                    <button class="f-reset" data-reset="${esc(f.path)}" title="Back to the config file"><i data-icon="undo"></i></button>
                </div>
                ${this.tableHtml(f.kind, rows, '', f)}
                <div class="list-foot">
                    ${this.data.kinds[f.kind].fixed ? '' : `<button class="btn wood small" data-add="" data-kind="${esc(f.kind)}">+ Add a row</button>`}
                    <span class="grow"></span>
                    ${dirty ? `<span class="dirty">Not saved</span><button class="btn wood small" data-revert>Undo</button><button class="btn small" data-save>Save</button>` : ''}
                </div>
            </div>`;
    },
    /** One table for a list of `kind`; `ptr` = where this list sits inside the field's value ('' = the top). */
    tableHtml(kind, rows, ptr, f) {
        const k = this.data.kinds[kind];
        const at = (i, key) => esc([ptr, i, key].filter((x) => x !== '' && x !== undefined).join('/'));
        if (k.each) {            // a list of lists (advent: one rewards list per day)
            return `<table class="lt"><tbody>${rows.map((row, i) => `
                <tr><td class="rowname">${esc(k.rowLabel)} ${i + 1}</td><td>${this.tableHtml(k.each, row || [], at(i), f)}
                    <div class="list-foot"><button class="btn wood small" data-add="${at(i)}" data-kind="${esc(k.each)}">+ Add</button></div></td></tr>`).join('')}</tbody></table>`;
        }
        if (k.plain) {           // every row is one value
            return `<table class="lt"><tbody>${rows.map((row, i) => `
                <tr><td><input class="inp" type="${k.plain === 'float' ? 'number' : 'text'}" data-ptr="${at(i)}" value="${esc(row)}" ${k.plain === 'float' ? `step="0.01" min="${f.min ?? 0}" max="${f.max ?? 1}"` : 'style="width:100%" spellcheck="false" maxlength="64"'}></td>
                    <td><button class="x-row" data-del="${at(i)}"><i data-icon="close"></i></button></td></tr>`).join('')}</tbody></table>`;
        }
        const cols = k.cols.filter((c) => c.type !== 'sub');
        const subs = k.cols.filter((c) => c.type === 'sub');
        const head = `<tr>${cols.map((c) => `<th>${esc(c.label || '')}</th>`).join('')}<th></th></tr>`;
        const body = rows.map((row, i) => {
            const cells = cols.map((c) => `<td>${this.cellHtml(c, row, at(i))}</td>`).join('');
            const sub = subs.map((c) => `
                <tr class="sub"><td colspan="${cols.length + 1}">
                    <div class="lt-sub">${esc(c.label)}</div>
                    ${this.tableHtml(c.kind, row[c.key] || [], at(i, c.key), f)}
                    <div class="list-foot"><button class="btn wood small" data-add="${at(i, c.key)}" data-kind="${esc(c.kind)}">+ Add</button></div>
                </td></tr>`).join('');
            return `<tr>${cells}<td><button class="x-row" data-del="${at(i)}"><i data-icon="close"></i></button></td></tr>${sub}`;
        }).join('');
        return rows.length ? `<table class="lt"><thead>${head}</thead><tbody>${body}</tbody></table>` : '<span class="section-sub">Empty.</span>';
    },
    cellHtml(c, row, rowPtr) {
        const ptr = `${rowPtr}/${c.key}`;
        if (c.type === 'int') return `<input class="inp" type="number" data-ptr="${ptr}" value="${row[c.key] ?? 0}" min="${c.min}" max="${c.max}" step="1">`;
        if (c.type === 'text') return `<input class="inp" type="text" data-ptr="${ptr}" value="${esc(row[c.key] ?? '')}" maxlength="${c.max || 40}" spellcheck="false">`;
        if (c.type === 'bool') return `<label class="switch"><input type="checkbox" data-ptr="${ptr}" ${row[c.key] ? 'checked' : ''}><span class="track"></span></label>`;
        // an item of the server, or money
        const money = c.type === 'what' ? row.money : (c.type === 'reward' && row.type === 'money' ? row.account : null);
        const item = c.type === 'what' ? row.item : (c.type === 'reward' ? row.name : row.item);
        const known = this.data.items.some((i) => i.name === item);
        const cur = money ? `money:${money}` : (known ? `item:${item}` : 'other');
        const opts = this.data.items.map((i) => `<option value="item:${esc(i.name)}" ${cur === `item:${i.name}` ? 'selected' : ''}>${esc(i.label)}</option>`).join('');
        const cash = c.type === 'item' ? '' : `<option value="money:cash" ${cur === 'money:cash' ? 'selected' : ''}>Cash</option><option value="money:bank" ${cur === 'money:bank' ? 'selected' : ''}>Bank</option>`;
        return `<div class="what">
            ${money ? `<span class="ph" style="width:26px;height:26px;color:var(--gold)">${ICONS.coin}</span>` : (known ? imgTag(item) : '')}
            <select class="inp" data-what="${rowPtr}" data-ctype="${c.type}">${cash}${opts}<option value="other" ${cur === 'other' ? 'selected' : ''}>Other item…</option></select>
            ${cur === 'other' ? `<input class="inp" type="text" data-other="${rowPtr}" data-ctype="${c.type}" value="${esc(item ?? '')}" placeholder="item name" maxlength="64" spellcheck="false">` : ''}
        </div>`;
    },
    /* walking the working copy by pointer ('2/rewards/0/amount') */
    node(root, ptr) {
        let n = root;
        if (ptr === '') return n;
        for (const key of String(ptr).split('/')) n = n[/^\d+$/.test(key) ? Number(key) : key];
        return n;
    },
    parent(root, ptr) {
        const parts = String(ptr).split('/');
        const last = parts.pop();
        return [this.node(root, parts.join('/')), /^\d+$/.test(last) ? Number(last) : last];
    },
    listOf(el) {
        const host = el.closest('[data-list]');
        const f = this.field(host.dataset.list);
        return [f, this.work(f), host];
    },
    touch(f, host, redraw) {
        this.dirty[f.path] = true;
        if (redraw) {
            const scroll = $('#ad-content').scrollTop;
            host.outerHTML = this.listHtml(f);
            hydrateIcons($('#ad-content'));
            $('#ad-content').scrollTop = scroll;
        } else if (!$('.dirty', host)) {
            host.querySelector(':scope > .list-foot').insertAdjacentHTML('beforeend', '<span class="dirty">Not saved</span><button class="btn wood small" data-revert>Undo</button><button class="btn small" data-save>Save</button>');
        }
    },

    /* ---------- talking to the game ---------- */
    async save(path, value, el) {
        const res = await post('adminSet', { path, value });
        const f = this.field(path);
        if (!res || !res.ok) {
            this.toast((res && res.message) || 'That value cannot be used here.', true);
            Sfx.play('miss');
            if (el) { el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 900); }
            return false;
        }
        if (f) {
            f.value = res.value;
            f.changed = JSON.stringify(res.value) !== JSON.stringify(f.default);
            delete this.lists[path]; delete this.dirty[path];
        }
        this.toast('Saved');
        Sfx.play('click');
        return true;
    },
    async act(name, a, b) {
        const res = await post('adminAction', { name, a, b });
        if (!res) return;
        if (res.state) this.data.state = res.state;
        this.toast(res.message || (res.ok ? 'Done' : 'Not possible right now'), !res.ok);
        Sfx.play(res.ok ? 'chime' : 'miss');
        if (name !== 'goto_') this.render();
    },
    async loc(action, name, a, b) {
        const res = await post('adminLoc', { action, name, a, b });
        if (!res) return;
        if (res.places) this.data.places = res.places;
        if (res.custom !== undefined) this.data.state.custom[name] = res.custom;
        this.toast(res.message || (res.ok ? 'Done' : 'Not possible right now'), !res.ok);
        Sfx.play(res.ok ? 'click' : 'miss');
        this.render();
    },
    place(type, model, extra = {}) {
        const p = this.data.places.find((x) => x.name === type);
        post('adminPlace', { type, model, tab: this.tab, title: model ? 'Decoration' : (p ? p.label : type), ...extra });
    },
    /** Buttons that destroy something ask once: the second click within 3 s does it. */
    confirmed(btn) {
        if (!btn.dataset.confirm) return true;
        if (btn.dataset.armed) return true;
        btn.dataset.armed = '1';
        btn.dataset.text = btn.textContent;
        btn.textContent = btn.dataset.confirm;
        setTimeout(() => { delete btn.dataset.armed; if (btn.isConnected) btn.textContent = btn.dataset.text; }, 3000);
        return false;
    },
};

/* ==========================================================================
   Events (only inside the admin window)
   ========================================================================== */
document.addEventListener('click', async (e) => {
    const root = e.target.closest('#admin');
    if (!root) return;
    const btn = e.target.closest('button');
    if (!btn || btn.matches('[data-close]')) return;
    const ds = btn.dataset;

    if (ds.atab) return Admin.setTab(ds.atab);
    if (!Admin.confirmed(btn)) return;

    if (ds.act) {
        const from = ds.from ? $(ds.from) : null, from2 = ds.from2 ? $(ds.from2) : null;
        const a = from ? from.value : ds.a, b = from2 ? from2.value : ds.b;
        return Admin.act(ds.act, a === '' ? undefined : (isNaN(Number(a)) || a === undefined ? a : Number(a)), b === undefined ? undefined : Number(b));
    }
    if (ds.loc) return Admin.loc(ds.loc, ds.name, ds.a !== undefined ? Number(ds.a) : undefined);
    if (ds.spots) { Admin.openSpots[ds.spots] = !Admin.openSpots[ds.spots]; return Admin.render(); }
    if (ds.place) {
        const r = $(`#zr-${ds.place}`), n = $(`#zn-${ds.place}`);
        return Admin.place(ds.place, null, { radius: r ? Number(r.value) : undefined, label: n ? n.value : undefined });
    }
    if (ds.decor) return Admin.place('decor', ds.decor);
    if ('decorCustom' in ds) {
        const model = $('#ad-dmodel').value.trim();
        if (!/^[A-Za-z0-9_]+$/.test(model)) return Admin.toast('Type a model name first (letters, numbers, _).', true);
        return Admin.place('decor', model);
    }
    if (ds.cat) { Admin.decor.cat = ds.cat; return Admin.render(); }
    if (ds.reset) {
        const data = await post('adminReset', { what: ds.reset });
        if (data) { Admin.update(data); Admin.toast('Back to the config file'); Sfx.play('click'); }
        return;
    }
    // a choice shown as buttons
    if (ds.path && ds.value !== undefined) {
        if (await Admin.save(ds.path, ds.value)) Admin.render();
        return;
    }
    // − / + next to a number
    if (ds.step) {
        const input = $(`input[data-path="${CSS.escape(ds.for)}"]`, root);
        const f = Admin.field(ds.for);
        const next = Math.max(f.min, Math.min(f.max, Number(input.value) + Number(ds.step)));
        input.value = f.type === 'int' ? Math.round(next) : Math.round(next * 1000) / 1000;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        return;
    }
    // list editors
    if (btn.closest('[data-list]')) {
        const [f, rows, host] = Admin.listOf(btn);
        if ('add' in ds) {
            const list = Admin.node(rows, ds.add);
            const kind = Admin.data.kinds[ds.kind];
            const cap = ds.add === '' ? (f.maxRows || 40) : 6;
            if (list.length >= cap) return Admin.toast(`No more than ${cap} rows here.`, true);
            list.push(kind.plain ? (kind.plain === 'float' ? 0.5 : '') : clone(kind.blank));
            return Admin.touch(f, host, true);
        }
        if (ds.del !== undefined) {
            const [parent, key] = Admin.parent(rows, ds.del);
            parent.splice(key, 1);
            return Admin.touch(f, host, true);
        }
        if ('revert' in ds) { delete Admin.lists[f.path]; delete Admin.dirty[f.path]; return Admin.render(); }
        if ('save' in ds) { if (await Admin.save(f.path, rows)) Admin.render(); return; }
    }
});

document.addEventListener('change', async (e) => {
    const el = e.target;
    if (!el.closest || !el.closest('#admin')) return;
    const ds = el.dataset;

    if (el.id === 'ad-markers') return post('adminMarkers', { on: el.checked }).then(() => { Admin.data.markers = el.checked; });

    // a cell of a list editor
    if (el.closest('[data-list]') && (ds.ptr !== undefined || ds.what !== undefined || ds.other !== undefined)) {
        const [f, rows, host] = Admin.listOf(el);
        if (ds.ptr !== undefined) {
            const [parent, key] = Admin.parent(rows, ds.ptr);
            parent[key] = el.type === 'checkbox' ? el.checked : (el.type === 'number' ? Number(el.value) : el.value);
            return Admin.touch(f, host, false);
        }
        const row = Admin.node(rows, ds.what !== undefined ? ds.what : ds.other);
        const type = ds.ctype;
        let kind, name;
        if (ds.other !== undefined) { kind = 'item'; name = el.value.trim(); }
        else if (el.value === 'other') { kind = 'item'; name = ''; }
        else { [kind, name] = el.value.split(':'); }
        if (type === 'what') {
            delete row.item; delete row.money;
            row[kind === 'money' ? 'money' : 'item'] = name;
        } else if (type === 'reward') {
            delete row.name; delete row.account;
            row.type = kind;
            row[kind === 'money' ? 'account' : 'name'] = name;
        } else {
            row.item = name;
        }
        return Admin.touch(f, host, ds.other === undefined);
    }

    // one setting
    if (ds.path) {
        const f = Admin.field(ds.path);
        if (!f) return;
        let value = el.value;
        if (f.type === 'bool') value = el.checked;
        else if (f.type === 'int' || f.type === 'float') value = Number(el.value);
        else if (f.type === 'chance') value = Number(el.value) / 100;
        const ok = await Admin.save(ds.path, value, el);
        const row = el.closest('.field');
        if (ok) {
            if (f.type === 'int' || f.type === 'float' || f.type === 'text') el.value = f.value;
            if (row) row.classList.toggle('changed', f.changed);
            el.classList.add('ok'); setTimeout(() => el.classList.remove('ok'), 700);
            $$('#ad-tabs button').forEach((b) => { if (b.dataset.atab === `g:${f.group || ''}`) b.classList.add('ping'); });
            if (ds.path === 'Ambience.GroundSnow') Admin.data.state.snow = value;
        } else {
            if (f.type === 'bool') el.checked = !!f.value; else if (f.type === 'chance') el.value = Math.round(f.value * 100); else el.value = f.value;
        }
    }
});

document.addEventListener('input', (e) => {
    const el = e.target;
    if (!el.closest || !el.closest('#admin')) return;
    if (el.dataset.chance !== undefined) el.nextElementSibling.textContent = `${el.value}%`;
    if (el.id === 'ad-dq') {
        Admin.decor.q = el.value;
        const pos = el.selectionStart;
        Admin.render();
        const again = $('#ad-dq'); again.focus(); again.setSelectionRange(pos, pos);
    }
});

/* ==========================================================================
   Browser preview: html/index.html?demo=admin&tab=g:gifts
   The data is html/demo/admin.json, written from the real settings list by
   tools/gen_admin_demo.py, so the preview shows exactly what the game shows.
   ========================================================================== */
const AdminDemo = {
    data: null,
    async start(params) {
        try { this.data = await fetch('demo/admin.json').then((r) => r.json()); } catch (e) { return console.error('demo/admin.json is missing: run tools/gen_admin_demo.py'); }
        if (params.get('tab')) this.data.tab = params.get('tab');
        if (params.get('spots')) Admin.openSpots[params.get('spots')] = true;
        openPanel({ panel: 'admin', data: this.data });
        // &focus=<setting path>: scroll that setting to the top (screenshots of a list editor)
        const focus = params.get('focus');
        if (focus) setTimeout(() => { const el = document.querySelector(`[data-field="${CSS.escape(focus)}"]`); if (el) el.scrollIntoView({ block: 'start' }); }, 50);
    },
    respond(name, data) {
        const d = this.data;
        if (name === 'adminSet') {
            const f = Admin.field(data.path);
            if (f && (f.type === 'int' || f.type === 'float') && (isNaN(data.value) || data.value < f.min || data.value > f.max)) return { ok: false, message: 'That value cannot be used here.' };
            return { ok: true, value: data.value };
        }
        if (name === 'adminReset') {
            for (const g of d.groups) for (const f of g.fields) {
                if (f.path && (data.what === '*' || data.what === f.path || data.what === `group:${g.id}`)) { f.value = clone(f.default); f.changed = false; }
            }
            return clone(d);
        }
        if (name === 'adminAction') {
            const st = d.state;
            if (data.name === 'season') { st.season.mode = data.a; st.season.active = data.a === 'on' || (data.a === 'auto' && st.season.byDate); }
            if (data.name === 'treeAdd') st.tree.total += Number(data.a) || 0;
            if (data.name === 'treeReset') st.tree.total = 0;
            if (data.name === 'advent') { st.advent.testing = data.a !== 'off'; if (data.a !== 'off') st.advent.today = Number(data.a); }
            if (data.name === 'nightStart') { st.night.status = 'announce'; st.night.label = st.night.zones[(Number(data.a) || 1) - 1]; }
            if (data.name === 'nightStop') st.night.status = 'idle';
            return { ok: true, message: 'Done (preview)', state: st };
        }
        if (name === 'adminLoc') {
            const p = d.places.find((x) => x.name === data.name);
            if (data.action === 'del') p.spots.splice(data.a - 1, 1);
            if (data.action === 'clear') p.spots = [];
            if (data.action === 'addHere') p.spots.push({ i: p.spots.length + 1, d: 0 });
            p.spots.forEach((s, i) => { s.i = i + 1; });
            return { ok: true, message: 'Done (preview)', places: d.places, custom: data.action !== 'reset' };
        }
        if (name === 'adminPlace') { Admin.toast(`Preview: in game the window closes and you place "${data.model || data.type}" with the mouse.`); return 1; }
        return 1;
    },
};
window.AdminDemo = AdminDemo;
