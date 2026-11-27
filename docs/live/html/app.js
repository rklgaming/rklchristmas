'use strict';
/* ==========================================================================
   Yuletide - NUI
   ========================================================================== */
const IN_GAME = typeof GetParentResourceName === 'function';
const RES = IN_GAME ? GetParentResourceName() : 'rklchristmas';

const S = {
    strings: {},
    items: {},
    mischief: [],
    recipes: [],
    cheerLabel: 'Cheer',
    cancelKey: 'X',
    features: { advent: true, tree: true, kitchen: true },
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const t = (key, fallback) => S.strings[key] || fallback || key;
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n || 0).toLocaleString('en-US');

function post(name, data = {}) {
    if (!IN_GAME) return Promise.resolve(Demo.respond(name, data));
    return fetch(`https://${RES}/${name}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify(data),
    }).then((r) => r.json()).catch(() => null);
}

function hexToRgba(hex, alpha) {
    const h = String(hex || '#7fd3ff').replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
const treatVars = (color) => `--pc:${color};--pc-soft:${hexToRgba(color, 0.38)}`;

function formatTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* ==========================================================================
   Icons
   ========================================================================== */
const svg = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const ICONS = {
    snowflake: svg('<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17"/><path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2M3.6 10.2l3.2-1.1-.7-3.3M20.4 13.8l-3.2 1.1.7 3.3M20.4 10.2l-3.2-1.1.7-3.3M3.6 13.8l3.2 1.1-.7 3.3"/>'),
    gift: svg('<rect x="3.5" y="8" width="17" height="4.5" rx="1"/><path d="M5 12.5V21h14v-8.5M12 8v13"/><path d="M12 8C10.5 4 6.5 3.6 6.5 6.2 6.5 8 9.5 8 12 8zM12 8c1.5-4 5.5-4.4 5.5-1.8C17.5 8 14.5 8 12 8z"/>'),
    tree: svg('<path d="M12 2.5l4.2 5.5h-2.4l4.4 5.6h-2.6L20 19H4l4.4-5.4H5.8L10.2 8H7.8z"/><path d="M12 19v3"/>'),
    star: svg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
    bell: svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.8 2.2H4.2z"/><path d="M10 20.5a2 2 0 0 0 4 0"/><path d="M12 3v2"/>'),
    note: svg('<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="17.5" cy="16" r="2.6"/>'),
    mug: svg('<path d="M4 9h12v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 11h1.6a2.6 2.6 0 0 1 0 5.2H16"/><path d="M7.5 5.5c0-1.2 1-1.4 1-2.6M11.5 5.5c0-1.2 1-1.4 1-2.6"/>'),
    candy: svg('<path d="M9 21V9a4.5 4.5 0 0 1 9 0v1.5"/><path d="M9 12.5l3.5-2.2M9 16.5l3.5-2.2M11.2 5.4l2.6 2.8M15.2 4.9l-.6 3.6"/>'),
    ornament: svg('<circle cx="12" cy="14" r="7"/><path d="M10 7V5.2h4V7M12 5.2V3"/><path d="M5.6 12c2 1.4 4.2 1.6 6.4.2s4.4-1.2 6.4.2"/>'),
    calendar: svg('<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 12.6l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor" stroke="none"/>'),
    moon: svg('<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/><path d="M17 4l.500 1.500L19 6l-1.500.500L17 8l-.500-1.500L15 6l1.500-.500z" fill="currentColor" stroke="none"/>'),
    horns: svg('<path d="M7 11C3 9 2.5 5 4.5 2.5 4.8 6 7 7.5 9 8M17 11c4-2 4.5-6 2.5-8.500C19.200 6 17 7.500 15 8"/><path d="M7 11a5 5 0 0 1 10 0v4c0 3.500-2.200 6-5 6s-5-2.500-5-6z"/><circle cx="10" cy="13" r="1" fill="currentColor"/><circle cx="14" cy="13" r="1" fill="currentColor"/><path d="M10 17.500h4"/>'),
    ghost: svg('<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.3-1.600L14.400 21 12 19.400 9.600 21l-2.300-1.600z"/><circle cx="9.500" cy="11" r="1.100" fill="currentColor"/><circle cx="14.500" cy="11" r="1.100" fill="currentColor"/>'),
    eye: svg('<path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
    skate: svg('<path d="M6 3v9.500c0 1.500 1 2.500 2.500 2.500H17a3 3 0 0 0 0-6h-3.500L12 3z"/><path d="M4 20h15a2 2 0 0 0 2-2M8.500 15v5M16 15v5"/>'),
    boot: svg('<path d="M7 3h6v9l5 2.500a3 3 0 0 1 2 2.800V20H7z"/><path d="M7 16.500h13M10 7h3M10 10h3"/>'),
    nose: svg('<circle cx="12" cy="13" r="5" fill="currentColor" opacity=".35"/><circle cx="12" cy="13" r="5"/><path d="M12 3v3M5 6l2 2.200M19 6l-2 2.200M3 13h2.500M18.500 13H21"/>'),
    coal: svg('<path d="M4 15l2.500-6L12 6l6 2.500 2 6-3.500 4.500H8z"/><path d="M6.500 9l4 3.500L12 6M10.500 12.500l-2.500 7M10.500 12.500l7.500-4M10.500 12.500l6 6.500"/>'),
    shield: svg('<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    cheer: svg('<path d="M12 21C7 17.500 3.500 14.200 3.500 9.800 3.500 6.900 5.700 5 8.100 5c1.600 0 3 .800 3.900 2.200C12.900 5.800 14.300 5 15.900 5c2.400 0 4.600 1.900 4.600 4.800 0 4.400-3.500 7.700-8.500 11.200z"/><path d="M12 10.500l.8 1.700 1.800.2-1.300 1.300.3 1.800-1.600-.9-1.600.9.300-1.800-1.300-1.300 1.800-.2z" fill="currentColor" stroke="none"/>'),
    door: svg('<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M4 21h16"/><circle cx="15" cy="12.500" r="1" fill="currentColor"/>'),
    leaf: svg('<path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19l8-8"/>'),
    crown: svg('<path d="M3 8l4.500 4L12 5l4.500 7L21 8l-2 11H5z"/><path d="M5 19h14"/>'),
    bag: svg('<path d="M6 8h12l-1 13H7z"/><path d="M9 8a3 3 0 0 1 6 0"/><path d="M9.500 12.500c1.600 1.200 3.400 1.200 5 0"/>'),
    pin: svg('<path d="M12 21s-6-5.600-6-10.500a6 6 0 0 1 12 0C18 15.400 12 21 12 21z"/><circle cx="12" cy="10.500" r="2.200"/>'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    undo: svg('<path d="M4 9h10a6 6 0 0 1 0 12H9"/><path d="M8 5L4 9l4 4"/>'),
    check: svg('<path d="M5 12.500l4.500 4.500L19 7"/>'),
    lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    coin: svg('<circle cx="12" cy="12" r="8"/><path d="M14.500 9.500c0-1.200-1.100-2-2.500-2s-2.500.800-2.500 2 1.100 1.700 2.500 2 2.500.800 2.500 2-1.100 2-2.500 2-2.500-.800-2.500-2M12 6v1.500M12 16.500V18"/>'),
};
const icon = (name) => ICONS[name] || ICONS.snowflake;
window.PH = `<span class="ph">${ICONS.gift}</span>`;

function itemImage(name) {
    const item = S.items[name];
    return item && item.image ? item.image : `assets/items/${name}.png`;
}
const itemLabel = (name) => (S.items[name] && S.items[name].label) || name;
const imgTag = (name) => `<img src="${esc(itemImage(name))}" alt="" onerror="this.outerHTML=window.PH">`;

function hydrateIcons(root = document) {
    $$('i[data-icon]', root).forEach((el) => { if (!el.innerHTML) el.innerHTML = icon(el.dataset.icon); });
}
function applyStrings(root = document) {
    $$('[data-t]', root).forEach((el) => { const v = S.strings[el.dataset.t]; if (v) el.textContent = v; });
}

/* ==========================================================================
   Procedural sound (WebAudio) - no audio files needed
   ========================================================================== */
const Sfx = (() => {
    let ctx, master;
    const ensure = () => {
        if (!ctx) {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
            master = ctx.createGain();
            master.gain.value = 0.32;
            const comp = ctx.createDynamicsCompressor();
            master.connect(comp).connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    };
    function tone(freq, start, dur, { type = 'sine', vol = 0.5, slide = 0, attack = 0.01 } = {}) {
        const c = ensure(), o = c.createOscillator(), g = c.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, c.currentTime + start);
        if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), c.currentTime + start + dur);
        g.gain.setValueAtTime(0.0001, c.currentTime + start);
        g.gain.exponentialRampToValueAtTime(vol, c.currentTime + start + attack);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
        o.connect(g).connect(master);
        o.start(c.currentTime + start);
        o.stop(c.currentTime + start + dur + 0.05);
    }
    function noise(start, dur, { vol = 0.4, from = 400, to = 2400, q = 1.2, type = 'bandpass' } = {}) {
        const c = ensure();
        const buffer = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        src.buffer = buffer;
        f.type = type; f.Q.value = q;
        f.frequency.setValueAtTime(from, c.currentTime + start);
        f.frequency.exponentialRampToValueAtTime(to, c.currentTime + start + dur);
        g.gain.setValueAtTime(0.0001, c.currentTime + start);
        g.gain.exponentialRampToValueAtTime(vol, c.currentTime + start + dur * 0.3);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
        src.connect(f).connect(g).connect(master);
        src.start(c.currentTime + start);
    }
    // one shake of sleigh bells
    const shake = (at, vol = 0.14) => {
        [3136, 4186, 5274, 6272].forEach((f, i) => tone(f * (0.98 + Math.random() * 0.04), at + i * 0.004, 0.16, { type: 'triangle', vol: vol / (i * 0.5 + 1) }));
        noise(at, 0.07, { vol: vol * 0.7, from: 7000, to: 9000, q: 4 });
    };
    // a bell-like note (carols, chimes)
    const bellNote = (freq, at, dur, vol = 0.32) => {
        tone(freq, at, dur, { type: 'triangle', vol });
        tone(freq * 2, at, dur * 0.6, { vol: vol * 0.35 });
        tone(freq * 3.01, at, dur * 0.3, { vol: vol * 0.12 });
    };
    const sounds = {
        collect: () => { [659, 784, 988, 1319].forEach((f, i) => bellNote(f, i * 0.07, 0.5, 0.26)); shake(0.05); },
        reward: () => { [784, 988, 1175, 1568].forEach((f, i) => bellNote(f, i * 0.06, 0.6, 0.24)); shake(0.1); shake(0.28); },
        gather: () => { tone(392, 0, 0.3, { type: 'triangle', vol: 0.3 }); tone(587, 0.08, 0.4, { type: 'triangle', vol: 0.25 }); },
        chime: () => { [1047, 1319, 1568].forEach((f, i) => bellNote(f, i * 0.09, 0.9, 0.22)); },
        jingle: () => { for (let i = 0; i < 6; i++) shake(i * 0.11, 0.16); },
        hex: () => { tone(880, 0, 1.0, { type: 'sine', vol: 0.16, slide: 0.35 }); tone(1320, 0, 1.0, { type: 'sine', vol: 0.1, slide: 0.35 }); noise(0, 0.9, { vol: 0.18, from: 6000, to: 800, q: 2 }); },
        freeze: () => { noise(0, 0.5, { vol: 0.3, from: 9000, to: 1500, q: 3 }); [2093, 1568, 1175, 880].forEach((f, i) => tone(f, i * 0.05, 0.5, { vol: 0.12 })); },
        shatter: () => { for (let i = 0; i < 6; i++) noise(i * 0.03, 0.09, { vol: 0.22, from: 3000 + Math.random() * 5000, to: 6000, q: 6 }); },
        slip: () => tone(900, 0, 0.35, { type: 'sine', vol: 0.18, slide: 0.25 }),
        splat: () => { noise(0, 0.22, { vol: 0.5, from: 900, to: 150, q: 0.8 }); tone(110, 0, 0.2, { vol: 0.4, slide: 0.5 }); },
        wind: () => { noise(0, 3.2, { vol: 0.22, from: 300, to: 1400, q: 1.6 }); noise(0.6, 2.6, { vol: 0.12, from: 1800, to: 500, q: 3 }); },
        bell: () => { [110, 220, 330.5, 441.8].forEach((f, i) => tone(f, 0, 3.2 - i * 0.5, { vol: 0.32 / (i + 1) })); },
        victory: () => { [523, 659, 784, 1046, 1318].forEach((f, i) => bellNote(f, i * 0.12, 0.9, 0.26)); for (let i = 0; i < 5; i++) shake(0.1 + i * 0.12, 0.1); },
        defeat: () => { [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.22, 0.9, { type: 'triangle', vol: 0.25 })); },
        sip: () => { for (let i = 0; i < 4; i++) tone(260 + Math.random() * 300, i * 0.08, 0.12, { vol: 0.16, slide: 1.6 }); },
        bubble: () => { for (let i = 0; i < 7; i++) tone(180 + Math.random() * 260, i * 0.09, 0.14, { vol: 0.16, slide: 2.2 }); },
        nova: () => { noise(0, 1.1, { vol: 0.5, from: 5000, to: 120, q: 0.7 }); tone(90, 0, 1.0, { vol: 0.5, slide: 0.4 }); },
        fireworks: () => { for (let i = 0; i < 5; i++) { const at = i * 0.45 + Math.random() * 0.2; tone(700, at, 0.25, { vol: 0.08, slide: 2.2 }); noise(at + 0.25, 0.5, { vol: 0.3, from: 2500, to: 300, q: 0.6 }); } },
        stir: () => { tone(880, 0, 0.18, { type: 'triangle', vol: 0.3 }); tone(1320, 0.05, 0.25, { vol: 0.2 }); },
        miss: () => tone(160, 0, 0.35, { type: 'sawtooth', vol: 0.2, slide: 0.6 }),
        sour: () => { tone(233, 0, 0.3, { type: 'sawtooth', vol: 0.14, slide: 0.85 }); tone(247, 0, 0.3, { type: 'sawtooth', vol: 0.12, slide: 0.85 }); },
        click: () => tone(1200, 0, 0.05, { type: 'triangle', vol: 0.12 }),
        open: () => { noise(0, 0.4, { vol: 0.1, from: 600, to: 2600, q: 2 }); shake(0.02, 0.12); shake(0.16, 0.1); },
    };
    return {
        play: (name) => { try { (sounds[name] || (() => {}))(); } catch (e) { /* audio unavailable */ } },
        note: (freq, dur) => { try { bellNote(freq, 0, Math.max(0.25, dur)); } catch (e) { /* audio unavailable */ } },
    };
})();

/* ==========================================================================
   Prompt + progress
   ========================================================================== */
const Prompt = {
    show(data) {
        if (!data) { $('#prompt').classList.add('hidden'); return; }
        $('#prompt-key').textContent = data.key || 'E';
        $('#prompt-label').textContent = data.label || '';
        $('#prompt-icon').innerHTML = icon(data.icon || 'gift');
        $('#prompt').classList.remove('hidden');
    },
};

const Progress = {
    raf: null,
    start(data) {
        const el = $('#progress'), ring = $('#ring-fg');
        cancelAnimationFrame(this.raf);
        clearTimeout(this.hideT);
        el.classList.remove('hidden', 'cancelled');
        $('#progress-label').textContent = data.label || '';
        $('#progress-key').textContent = data.cancelKey || S.cancelKey;
        $('#progress-icon').innerHTML = icon(data.icon || 'gift');
        const total = 326.7, t0 = performance.now(), dur = data.duration || 1000;
        const step = (now) => {
            const p = Math.min(1, (now - t0) / dur);
            ring.style.strokeDashoffset = total * (1 - p);
            if (p < 1) this.raf = requestAnimationFrame(step);
        };
        ring.style.strokeDashoffset = total;
        this.raf = requestAnimationFrame(step);
    },
    end(data) {
        cancelAnimationFrame(this.raf);
        const el = $('#progress');
        if (data && data.cancelled) {
            el.classList.add('cancelled');
            this.hideT = setTimeout(() => el.classList.add('hidden'), 350);
        } else {
            el.classList.add('hidden');
        }
    },
};

/* ==========================================================================
   Toasts, cheer pill, rewards
   ========================================================================== */
const TOAST_ICONS = { success: 'check', error: 'close', info: 'snowflake', mischief: 'snowflake', cheer: 'cheer', night: 'moon', item: 'bag' };

function notify(data) {
    const box = $('#toasts');
    const type = data.type || 'info';
    const duration = data.duration || 4500;
    const el = document.createElement('div');
    el.className = `toast ${type}`;

    const iconHtml = data.item ? imgTag(data.item) : icon(data.icon || TOAST_ICONS[type] || 'snowflake');
    let msg = esc(data.message || '');
    if (data.items && data.items.length) {
        msg += ' <span style="color:var(--gold)">' + data.items.map((i) => `+${i.amount} ${esc(i.label)}`).join(', ') + '</span>';
    }
    el.innerHTML = `
        <div class="t-icon">${iconHtml}</div>
        <div class="t-text">${data.title ? `<div class="t-title">${esc(data.title)}</div>` : ''}<div class="t-msg">${msg}</div></div>
        ${data.cheer ? `<div class="t-cheer">+${data.cheer}</div>` : ''}
        <div class="t-timer" style="animation-duration:${duration}ms"></div>`;
    box.prepend(el);
    while (box.children.length > 5) box.lastChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 350); }, duration);
}

let cheerTimer;
function showCheer(data) {
    const pill = $('#cheer-pill');
    $('#cheer-total').textContent = fmt(data.total);
    $('#cheer-label').textContent = S.cheerLabel;
    const d = $('#cheer-delta');
    d.textContent = data.delta > 0 ? `+${data.delta}` : (data.delta < 0 ? data.delta : '');
    d.style.animation = 'none'; void d.offsetWidth; d.style.animation = '';
    pill.classList.remove('hidden');
    clearTimeout(cheerTimer);
    cheerTimer = setTimeout(() => pill.classList.add('hidden'), 4500);
    if (Almanac.data) { Almanac.data.profile.cheer = data.total; $('#a-cheer').textContent = fmt(data.total); }
}

const REWARD_ICONS = { gift: 'gift', frost: 'snowflake', boss: 'moon', carol: 'note', milestone: 'star', tree: 'tree', advent: 'calendar' };
const Reward = {
    queue: [], busy: false,
    push(data) { this.queue.push(data); if (!this.busy) this.next(); },
    next() {
        const data = this.queue.shift();
        if (!data) { this.busy = false; return; }
        this.busy = true;
        const root = $('#reward'), card = $('.reward-card', root);
        card.className = `reward-card ${data.style || ''}`;
        $('#reward-icon').innerHTML = icon(REWARD_ICONS[data.style] || 'gift');
        $('#reward-title').textContent = data.title || '';
        $('#reward-sub').textContent = data.subtitle || '';
        const cheer = $('#reward-cheer');
        cheer.classList.toggle('hidden', !data.cheer);
        $('b', cheer).textContent = `+${data.cheer || 0} ${S.cheerLabel}`;
        const items = (data.items || []).map((it, i) => `
            <div class="r-item" style="animation-delay:${0.15 + i * 0.08}s">${imgTag(it.name)}<div class="n">${esc(it.label || itemLabel(it.name))}</div><div class="a">x${it.amount}</div></div>`);
        (data.money || []).forEach((m, i) => items.push(`
            <div class="r-item" style="animation-delay:${0.15 + (items.length + i) * 0.08}s"><span class="ph">${ICONS.coin}</span><div class="n">${esc(t(m.account === 'bank' ? 'money_bank' : 'money_cash', m.account))}</div><div class="a">$${fmt(m.amount)}</div></div>`));
        $('#reward-items').innerHTML = items.join('');
        root.classList.remove('hidden', 'out');
        setTimeout(() => {
            root.classList.add('out');
            setTimeout(() => { root.classList.add('hidden'); this.next(); }, 400);
        }, data.duration || 4800);
    },
};

/* ==========================================================================
   Effects HUD (mischief + buffs)
   ========================================================================== */
const Effects = {
    list: [], timer: null,
    set(data) {
        const now = performance.now();
        this.list = [
            ...(data.mischief || []).map((c) => ({ ...c, kind: 'mischief', endsAt: now + c.remaining })),
            ...(data.buffs || []).map((b) => ({ ...b, kind: 'buff', endsAt: now + b.remaining })),
        ];
        this.render();
        clearInterval(this.timer);
        if (this.list.length) this.timer = setInterval(() => this.tick(), 250);
    },
    render() {
        $('#effects').innerHTML = this.list.map((e, i) => `
            <div class="effect ${e.kind}" data-i="${i}">
                <div class="e-ring">
                    <svg class="r" viewBox="0 0 42 42"><circle class="bg" cx="21" cy="21" r="19"/><circle class="fg" cx="21" cy="21" r="19"/></svg>
                    <div class="ic">${e.kind === 'buff' && e.item ? imgTag(e.item) : icon(e.icon)}</div>
                </div>
                <div class="e-text"><div class="e-label">${esc(e.label)}</div><div class="e-time"></div></div>
            </div>`).join('');
        this.tick();
    },
    tick() {
        const now = performance.now();
        let expired = false;
        this.list.forEach((e, i) => {
            const el = $(`.effect[data-i="${i}"]`);
            if (!el) return;
            const left = Math.max(0, e.endsAt - now);
            if (left <= 0) expired = true;
            $('.fg', el).style.strokeDashoffset = 119.4 * (1 - left / (e.duration || 1));
            $('.e-time', el).textContent = `${Math.ceil(left / 1000)}${t('seconds', 's')}`;
        });
        if (expired) {
            this.list = this.list.filter((e) => e.endsAt - now > 0);
            this.render();
            if (!this.list.length) clearInterval(this.timer);
        }
    },
};

const FLASH = { hit: 220, heal: 600, snowhit: 500 };
function overlay(data) {
    const el = $(`#ov-${data.type}`);
    if (!el) return;
    if (FLASH[data.type]) {
        el.classList.add('on');
        setTimeout(() => el.classList.remove('on'), FLASH[data.type]);
        return;
    }
    el.classList.toggle('on', !!data.active);
}

/* ==========================================================================
   Banner, Long Night HUD, boss bar
   ========================================================================== */
let bannerTimer;
function banner(data) {
    const el = $('#banner');
    clearTimeout(bannerTimer);
    el.className = data.style || 'frost';
    $('#banner-title').textContent = data.title || '';
    $('#banner-sub').textContent = data.subtitle || '';
    void el.offsetWidth;
    bannerTimer = setTimeout(() => {
        el.classList.add('out');
        bannerTimer = setTimeout(() => el.classList.add('hidden'), 800);
    }, data.duration || 6000);
}

const Night = {
    timeLeft: null, timer: null,
    update(data) {
        const hud = $('#night'), boss = $('#boss');
        if (!data) {
            hud.classList.add('hidden');
            boss.classList.add('hidden');
            clearInterval(this.timer);
            return;
        }
        hud.classList.remove('hidden');
        $('#night-label').textContent = data.label || '';
        $('#night-wave').textContent = data.status === 'boss' ? t('boss', 'Boss') : (data.status === 'announce' ? '-' : `${data.wave || 0} / ${data.waves || 0}`);
        $('#night-alive').textContent = data.alive || 0;
        this.timeLeft = data.status === 'announce' ? data.startsIn : data.timeLeft;
        this.renderTime();
        clearInterval(this.timer);
        this.timer = setInterval(() => { if (this.timeLeft > 0) { this.timeLeft -= 1; this.renderTime(); } }, 1000);

        if (data.status === 'boss' && data.boss !== undefined && data.boss !== null) {
            boss.classList.remove('hidden');
            $('#boss-label').textContent = data.bossLabel || '';
            const pct = Math.max(0, Math.min(1, data.boss));
            $('#boss-fill').style.width = `${pct * 100}%`;
            $('#boss-trail').style.width = `${pct * 100}%`;
            $('#boss-pct').textContent = `${Math.ceil(pct * 100)}%`;
        } else {
            boss.classList.add('hidden');
        }
    },
    renderTime() { $('#night-time').textContent = this.timeLeft == null ? '--:--' : formatTime(this.timeLeft); },
};

/* ==========================================================================
   Yule Almanac
   ========================================================================== */
const STAT_KEYS = ['gifts', 'hexed', 'carols', 'sour', 'bakes', 'gathered', 'ornaments', 'doors', 'foes', 'bosses'];
const rewardChip = (r) => r.kind === 'item'
    ? `<span class="chip">${imgTag(r.name)}${esc(r.label)} x${r.amount}</span>`
    : `<span class="chip"><span class="ph">${ICONS.coin}</span>$${fmt(r.amount)} ${esc(t(r.account === 'bank' ? 'money_bank' : 'money_cash'))}</span>`;

const Almanac = {
    data: null, tab: 'profile',
    open(data) {
        this.data = data;
        const panel = $('#almanac');
        clearTimeout(panel._hideT);
        panel.classList.remove('hidden', 'out');
        Sfx.play('open');
        this.render();
    },
    update(data) { if (data) { this.data = data; this.render(); } },
    setTab(tab) { this.tab = tab; this.render(); Sfx.play('click'); },
    has(tab) {
        const d = this.data || {};
        if (tab === 'advent') return !!d.advent;
        if (tab === 'tree') return !!d.tree;
        if (tab === 'recipes') return S.recipes.length > 0;
        if (tab === 'satchel') return !!d.satchel;
        return true;
    },
    render() {
        const d = this.data;
        if (!d) return;
        if (!this.has(this.tab)) this.tab = 'profile';
        $('#a-cheer').textContent = fmt(d.profile.cheer);
        $('#a-cheer-label').textContent = S.cheerLabel;
        // tabs: hide the ones the server has turned off, ping the ones with something to claim
        const ping = {
            advent: d.advent && d.advent.doors.some((x) => x.state === 'ready'),
            milestones: d.milestones.some((m) => !m.claimed && d.profile.cheer >= m.cheer),
        };
        $$('#a-tabs button').forEach((b) => {
            b.classList.toggle('hidden', !this.has(b.dataset.tab));
            b.classList.toggle('active', b.dataset.tab === this.tab);
            b.classList.toggle('ping', !!ping[b.dataset.tab]);
        });
        const content = $('#a-content');
        const scroll = content.dataset.tab === this.tab ? content.scrollTop : 0;
        content.innerHTML = this[`tab_${this.tab}`](d);
        if (content.dataset.tab !== this.tab) { content.style.animation = 'none'; void content.offsetWidth; content.style.animation = ''; }
        content.dataset.tab = this.tab;
        content.scrollTop = scroll;   // keep the place after a claim / an opened door
        hydrateIcons(content);
    },
    tab_profile(d) {
        const p = d.profile;
        const rank = p.rank ? `#${p.rank}` : '—';
        const ev = d.event || {};
        let evClass = '', evLabel = t('event_idle'), evValue = ev.next || t('event_none');
        if (ev.status === 'announce') { evLabel = t('event_announce'); evValue = ev.label; }
        else if (ev.status === 'active' || ev.status === 'boss') { evClass = 'live'; evLabel = t('event_live'); evValue = ev.label; }
        return `
            <div class="profile-hero">
                <div class="card profile-name">
                    <span class="lbl">${esc(t('you', 'You'))}</span>
                    <span class="nm">${esc(p.name)}</span>
                    <div style="margin-top:8px"><span class="season-chip ${d.season ? 'on' : 'off'}"><i data-icon="snowflake"></i>${esc(t(d.season ? 'season_active' : 'season_inactive'))}</span></div>
                </div>
                <div class="card stat-big"><b>${fmt(p.cheer)}</b><span>${esc(S.cheerLabel)}</span></div>
                <div class="card stat-big"><b>${rank}</b><span>${esc(t('rank'))}${p.total ? ` / ${fmt(p.total)}` : ''}</span></div>
            </div>
            <div class="section-title">${esc(t('tab_profile'))}</div>
            <div class="stats-grid">
                ${STAT_KEYS.map((k) => `<div class="card stat"><b>${fmt(p.stats[k])}</b><span>${esc(t(`stat_${k}`))}</span></div>`).join('')}
            </div>
            ${d.event ? `<div class="card event-card ${evClass}">
                <i data-icon="moon"></i>
                <div><div class="ev-l">${esc(evLabel)}</div><div class="ev-v">${esc(evValue)}</div></div>
            </div>` : ''}`;
    },
    tab_advent(d) {
        const a = d.advent;
        let note = '';
        if (a.today < 1) note = `${esc(t('advent_starts'))} ${esc(a.start)}`;
        else if (a.today > a.days) note = esc(t('advent_over'));
        else note = `${esc(t('advent_today'))}: ${a.today} / ${a.days}`;
        const stateHtml = {
            opened: `<i data-icon="check"></i>${esc(t('advent_opened'))}`,
            ready: `<i data-icon="gift"></i>${esc(t('advent_open'))}`,
            locked: '<i data-icon="lock"></i>',
            missed: esc(t('advent_missed')),
        };
        return `
            <div class="advent-head"><div class="section-title" style="flex:1">${esc(t('advent_title'))}</div><span class="advent-note">${note}</span></div>
            <p class="section-sub">${esc(t('advent_sub'))}</p>
            <div class="advent-grid">
                ${a.doors.map((door) => {
                    const cls = `door ${door.state} ${door.day === a.today ? 'today' : ''}`;
                    const loot = door.rewards ? `<div class="loot">${door.rewards.map((r) => r.kind === 'item' ? imgTag(r.name) : `<span class="ph">${ICONS.coin}</span>`).join('')}</div>` : '';
                    const inner = `<span class="num">${door.day}</span>${loot}<span class="state">${stateHtml[door.state] || ''}</span>`;
                    return door.state === 'ready'
                        ? `<button class="${cls}" data-door="${door.day}">${inner}</button>`
                        : `<div class="${cls}">${inner}</div>`;
                }).join('')}
            </div>`;
    },
    tab_tree(d) {
        const tr = d.tree;
        const goal = tr.stages.length ? tr.stages[tr.stages.length - 1].ornaments : 1;
        const done = tr.stage >= tr.stages.length;
        return `
            <div class="section-title">${esc(t('tree_title'))}</div>
            <p class="section-sub">${esc(t('tree_sub'))}</p>
            <div class="tree-hero">
                <div class="card stat-big"><b>${fmt(tr.total)}</b><span>${esc(t('tree_total'))}</span></div>
                <div class="card stat-big"><b>${fmt(tr.donated)}</b><span>${esc(t('tree_mine'))}</span></div>
                <div class="card stat-big"><b>${tr.stage} / ${tr.stages.length}</b><span>${esc(t('tree_stage'))}</span></div>
            </div>
            <div class="tree-bar">
                <div class="fill" style="width:${Math.min(100, (tr.total / goal) * 100)}%"></div>
                ${tr.stages.map((s) => `<div class="mark ${s.reached ? 'on' : ''}" style="left:${Math.min(100, (s.ornaments / goal) * 100)}%"><i data-icon="star"></i><b>${fmt(s.ornaments)}</b></div>`).join('')}
            </div>
            ${tr.stages.map((s, i) => `
                <div class="card stage ${s.reached ? 'reached' : ''}">
                    <div class="ms-badge"><b>${fmt(s.ornaments)}</b></div>
                    <div class="ms-info"><h3>${esc(s.label)}</h3><div class="chips">${s.rewards.map(rewardChip).join('')}</div></div>
                    <span class="tag">${s.claimed ? `<i data-icon="check"></i>${esc(t('claimed'))}` : (s.reached ? `<i data-icon="star"></i>${esc(t('tree_reached'))}` : `<i data-icon="lock"></i>${esc(t('tree_stage'))} ${i + 1}`)}</span>
                </div>`).join('')}
            <p class="section-sub" style="margin-top:10px">${esc(done ? t('tree_complete') : t('tree_hint'))}</p>`;
    },
    tab_leaderboard(d) {
        if (!d.leaderboard || !d.leaderboard.length) return `<div class="empty"><i data-icon="cheer"></i>${esc(t('no_entries'))}</div>`;
        return `<div class="section-title">${esc(t('tab_leaderboard'))}</div>` + d.leaderboard.map((row, i) => `
            <div class="lb-row ${i < 3 ? `top${i + 1}` : ''} ${row.name === d.profile.name ? 'me' : ''}">
                <div class="lb-rank"><span>${i + 1}</span></div>
                <div class="lb-name">${esc(row.name)}</div>
                <div class="lb-cheer"><i data-icon="cheer"></i>${fmt(row.cheer)}</div>
            </div>`).join('');
    },
    tab_milestones(d) {
        const cheer = d.profile.cheer;
        const max = d.milestones.length ? d.milestones[d.milestones.length - 1].cheer : 1;
        return `
            <div class="ms-progress">
                <div class="bar"><div style="width:${Math.min(100, (cheer / max) * 100)}%"></div></div>
                <div class="meta"><span>${fmt(cheer)} ${esc(S.cheerLabel)}</span><span>${fmt(max)}</span></div>
            </div>
            ${d.milestones.map((m) => {
                const ready = !m.claimed && cheer >= m.cheer;
                const btn = m.claimed
                    ? `<span class="btn done"><i data-icon="check"></i>${esc(t('claimed'))}</span>`
                    : ready
                        ? `<button class="btn" data-claim="${m.index}">${esc(t('claim'))}</button>`
                        : `<span class="btn ghost"><i data-icon="lock"></i>${esc(t('locked'))}</span>`;
                return `
                <div class="card ms ${m.claimed ? 'claimed' : ''} ${ready ? 'ready' : ''}">
                    <div class="ms-badge"><b>${fmt(m.cheer)}</b><span>${esc(S.cheerLabel)}</span></div>
                    <div class="ms-info"><h3>${esc(m.label)}</h3><div class="chips">${m.rewards.map(rewardChip).join('')}</div></div>
                    ${btn}
                </div>`;
            }).join('')}`;
    },
    tab_recipes() {
        return `<div class="section-title">${esc(t('tab_recipes'))}</div><div class="grid-2">` + S.recipes.map((r) => `
            <div class="card recipe-card" style="${treatVars(r.color)}">
                <div class="treat-img">${imgTag(r.item)}</div>
                <div>
                    <h3>${esc(r.label)}</h3>
                    <p>${esc(r.description)}</p>
                    <div class="chips">${r.ingredients.map((i) => `<span class="chip">${imgTag(i.item)}${i.amount}x ${esc(i.label)}</span>`).join('')}</div>
                </div>
            </div>`).join('') + '</div>';
    },
    tab_mischief() {
        return `<div class="section-title">${esc(t('mischief_compendium'))}</div><div class="grid-2">` + S.mischief.map((c) => `
            <div class="card mischief-card">
                <div class="ci"><i data-icon="${esc(c.icon)}"></i></div>
                <div><h3>${esc(c.label)}</h3><p>${esc(c.description)}</p><small>${esc(t('duration'))}: ${c.duration}${esc(t('seconds', 's'))}</small></div>
            </div>`).join('') + '</div>';
    },
    tab_satchel(d) {
        if (!d.satchel || !d.satchel.length) return `<div class="empty"><i data-icon="bag"></i>${esc(t('empty_satchel'))}</div>`;
        return `<div class="section-title">${esc(t('tab_satchel'))}</div><div class="satchel">` + d.satchel.map((it) => `
            <div class="card slot">
                <span class="qt">x${it.amount}</span>
                ${imgTag(it.name)}
                <div class="nm">${esc(it.label)}</div>
                ${it.usable ? `<button class="btn" data-use="${esc(it.name)}">${esc(t('use'))}</button>` : ''}
            </div>`).join('') + '</div>';
    },
};

/* ==========================================================================
   Yule Kitchen + stir minigame
   ========================================================================== */
const Kitchen = {
    recipes: [], selected: null, minigame: null, index: 1, result: null, busy: false,
    open(data) {
        this.recipes = data.recipes || [];
        this.minigame = data.minigame || { Enabled: false };
        this.index = data.index || 1;
        this.result = null;
        const ready = this.recipes.find((r) => r.canBake);
        this.selected = (ready || this.recipes[0] || {}).id;
        clearTimeout($('#kitchen')._hideT);
        $('#kitchen').classList.remove('hidden', 'out');
        $('#stir').classList.add('hidden');
        $('#baking').classList.add('hidden');
        this.render();
    },
    current() { return this.recipes.find((r) => r.id === this.selected); },
    select(id) { this.selected = id; this.result = null; this.render(); Sfx.play('click'); },
    render() {
        $('#k-list').innerHTML = this.recipes.map((r) => `
            <button class="recipe-item ${r.id === this.selected ? 'active' : ''}" data-recipe="${esc(r.id)}" style="${treatVars(r.color)}">
                <div class="treat-img">${imgTag(r.item)}</div>
                <span class="ri-name">${esc(r.label)}</span>
                <span class="ri-state ${r.canBake ? 'ok' : ''}"></span>
            </button>`).join('');
        const r = this.current();
        const detail = $('#k-detail');
        if (!r) { detail.innerHTML = ''; return; }
        detail.setAttribute('style', treatVars(r.color));
        let resultHtml = '';
        if (this.result) {
            resultHtml = this.result.success
                ? `<div class="bake-result ok">${esc(this.result.label)} x${this.result.amount}${this.result.cheer ? ` · +${this.result.cheer} ${esc(S.cheerLabel)}` : ''}</div>`
                : `<div class="bake-result bad">${esc(this.result.label || t('missing'))}</div>`;
        }
        detail.innerHTML = `
            <div class="big-treat">${imgTag(r.item)}</div>
            <h2>${esc(r.label)}</h2>
            <p>${esc(r.description)}</p>
            <div class="section-title" style="width:100%">${esc(t('ingredients'))}</div>
            <div class="ingredients">
                ${r.ingredients.map((i) => `
                    <div class="card ing ${i.have < i.amount ? 'missing' : ''}">
                        ${imgTag(i.item)}
                        <div class="nm">${esc(i.label)}</div>
                        <div class="ct">${i.have} / ${i.amount}</div>
                    </div>`).join('')}
            </div>
            ${r.canBake
                ? `<button class="btn red" data-bake><i data-icon="mug"></i>${esc(t('bake'))}</button>`
                : `<span class="btn ghost"><i data-icon="lock"></i>${esc(t('missing'))}</span>`}
            ${resultHtml}`;
        hydrateIcons(detail);
    },
    bake() {
        const r = this.current();
        if (!r || !r.canBake || this.busy || Stir.active || Stir.endT) return;
        if (document.activeElement) document.activeElement.blur();
        if (this.minigame && this.minigame.Enabled) Stir.start(this.minigame, (passed) => this.finish(passed));
        else this.finish(true);
    },
    async finish(passed) {
        if (passed === null || $('#kitchen').classList.contains('hidden') || $('#kitchen').classList.contains('out')) return;
        this.busy = true;
        const r = this.current();
        $('#baking-label').textContent = t('baking', 'Baking...');
        $('#baking').classList.remove('hidden');
        Sfx.play('bubble');
        const resp = await post('bake', { id: r.id, passed, index: this.index });
        if (!resp || !resp.result) {
            $('#baking').classList.add('hidden');
            this.busy = false;
            return;
        }
        setTimeout(() => {
            $('#baking').classList.add('hidden');
            this.result = resp.result;
            if (resp.result.recipes) this.recipes = resp.result.recipes;
            this.busy = false;
            this.render();
            Sfx.play(resp.result.success ? 'reward' : 'miss');
        }, resp.bakeTime || 3000);
    },
};

const Stir = {
    active: false, raf: null,
    start(cfg, done) {
        this.cfg = cfg; this.done = done;
        this.hits = 0; this.misses = 0;
        this.speed = 150 * (cfg.Speed || 1);
        this.angle = 0;
        this.zoneSize = Math.max(18, Math.min(180, (cfg.ZoneSize || 0.18) * 360));
        this.newZone();
        this.active = true;
        this.last = performance.now();
        $('#stir').classList.remove('hidden');
        $('#stir-feedback').textContent = '';
        this.updateCount();
        cancelAnimationFrame(this.raf);
        this.raf = requestAnimationFrame((n) => this.loop(n));
    },
    newZone() {
        this.zoneStart = (this.angle + 90 + Math.random() * 180) % 360;
        const a0 = this.zoneStart, a1 = a0 + this.zoneSize;
        const pt = (a) => { const r = (a - 90) * Math.PI / 180; return `${110 + 90 * Math.cos(r)} ${110 + 90 * Math.sin(r)}`; };
        $('#stir-zone').setAttribute('d', `M ${pt(a0)} A 90 90 0 ${this.zoneSize > 180 ? 1 : 0} 1 ${pt(a1)}`);
    },
    loop(now) {
        if (!this.active) return;
        const dt = (now - this.last) / 1000;
        this.last = now;
        this.angle = (this.angle + this.speed * dt) % 360;
        const r = (this.angle - 90) * Math.PI / 180;
        const m = $('#stir-marker');
        m.setAttribute('cx', 110 + 90 * Math.cos(r));
        m.setAttribute('cy', 110 + 90 * Math.sin(r));
        this.raf = requestAnimationFrame((n) => this.loop(n));
    },
    inZone() {
        const rel = (this.angle - this.zoneStart + 360) % 360;
        return rel <= this.zoneSize;
    },
    press() {
        if (!this.active) return;
        const fb = $('#stir-feedback'), liquid = $('#stir-liquid');
        fb.className = 'stir-feedback';
        void fb.offsetWidth;
        if (this.inZone()) {
            this.hits += 1;
            this.speed *= 1.14;
            fb.textContent = t('stir_success', 'Perfect stir!');
            fb.classList.add('ok');
            liquid.classList.remove('hit', 'miss'); void liquid.offsetWidth; liquid.classList.add('hit');
            Sfx.play('stir');
            this.newZone();
        } else {
            this.misses += 1;
            fb.textContent = t('stir_miss', 'Missed!');
            fb.classList.add('bad');
            liquid.classList.add('miss');
            setTimeout(() => liquid.classList.remove('miss'), 400);
            Sfx.play('miss');
        }
        this.updateCount();
        const rounds = this.cfg.Rounds || 3;
        if (this.hits >= rounds) this.end(true);
        else if (this.misses > (this.cfg.MaxMisses ?? 2)) this.end(false);
    },
    updateCount() { $('#stir-count').textContent = `${this.hits} / ${this.cfg.Rounds || 3}`; },
    end(passed) {
        this.active = false;
        cancelAnimationFrame(this.raf);
        this.endT = setTimeout(() => { this.endT = null; $('#stir').classList.add('hidden'); this.done(passed); }, 450);
    },
    cancel() {
        this.active = false;
        cancelAnimationFrame(this.raf);
        clearTimeout(this.endT);
        this.endT = null;
        $('#stir').classList.add('hidden');
    },
};

/* ==========================================================================
   Carol minigame
   Notes slide from the right towards the bell; press SPACE as each one reaches it.
   Every tune is a traditional carol in the public domain: [note, beats].
   ========================================================================== */
const NOTE_FREQ = { B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, 'F#4': 369.99, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25 };
const NOTE_ROW = { B3: 0, C4: 1, D4: 2, E4: 3, F4: 4, 'F#4': 4.5, G4: 5, A4: 6, B4: 7, C5: 8 };
const SONGS = {
    jingle: { bpm: 132, notes: [['E4', 1], ['E4', 1], ['E4', 2], ['E4', 1], ['E4', 1], ['E4', 2], ['E4', 1], ['G4', 1], ['C4', 1], ['D4', 1], ['E4', 3]] },
    deck: { bpm: 116, notes: [['G4', 1.5], ['F4', 0.5], ['E4', 1], ['D4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['C4', 1], ['D4', 0.5], ['E4', 0.5], ['F4', 0.5], ['D4', 0.5], ['E4', 1.5], ['D4', 0.5], ['C4', 1], ['B3', 1], ['C4', 2]] },
    joy: { bpm: 100, notes: [['C5', 2], ['B4', 1.5], ['A4', 0.5], ['G4', 3], ['F4', 1], ['E4', 2], ['D4', 2], ['C4', 3]] },
    wish: { bpm: 126, notes: [['D4', 1], ['G4', 1], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F#4', 0.5], ['E4', 1], ['E4', 1], ['E4', 1], ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F#4', 1], ['D4', 2]] },
};
const NOTE_COLORS = ['', 'g', 'y'];

const Carol = {
    active: false, raf: null, notes: [], endT: null,
    open(data) {
        const key = SONGS[data.song] ? data.song : 'jingle';
        const song = SONGS[key];
        const speed = Math.max(0.4, Math.min(2.5, Number(data.speed) || 1));
        const beat = 60 / (song.bpm * speed);
        this.window = Math.max(0.06, Math.min(0.4, Number(data.window) || 0.16));
        this.passRatio = Number(data.passRatio) || 0.6;
        this.travel = 2.4 / speed;                     // seconds a note needs to cross the track
        this.hits = 0;
        this.sent = false;

        const root = $('#carol'), track = $('#carol-track'), box = $('#carol-notes');
        clearTimeout(this.endT);
        root.classList.remove('hidden', 'out');
        $('#carol-song').textContent = t(`song_${key}`, key);
        $('#carol-feedback').className = 'carol-feedback';
        $('#carol-feedback').textContent = '';
        box.innerHTML = '';

        this.bellX = 86;
        this.width = track.clientWidth || 850;
        this.height = track.clientHeight || 150;
        let at = 1.6;                                   // lead-in before the first note
        this.notes = song.notes.map(([name, beats], i) => {
            const el = document.createElement('div');
            el.className = `cnote ${NOTE_COLORS[i % NOTE_COLORS.length]}`;
            el.innerHTML = ICONS.note;
            box.appendChild(el);
            const note = { el, time: at, freq: NOTE_FREQ[name], dur: beats * beat, y: this.height - 22 - (NOTE_ROW[name] ?? 3) * 13.2, state: 0 };
            at += beats * beat;
            return note;
        });
        this.length = this.notes[this.notes.length - 1].time + 0.7;
        $('#carol-hits').textContent = '0';
        $('#carol-total').textContent = `/ ${this.notes.length}`;

        this.t0 = performance.now();
        this.active = true;
        cancelAnimationFrame(this.raf);
        this.raf = requestAnimationFrame((n) => this.loop(n));
    },
    now() { return (performance.now() - this.t0) / 1000; },
    loop() {
        if (!this.active) return;
        const now = this.now();
        const pxPerSec = (this.width - this.bellX) / this.travel;
        for (const n of this.notes) {
            const x = this.bellX + (n.time - now) * pxPerSec;
            if (n.state === 0 && now - n.time > this.window) { n.state = 2; n.el.classList.add('miss'); this.feedback(false); }
            if (n.state !== 1) n.el.style.transform = `translate(${x}px, ${n.y}px)`;
            n.el.style.visibility = x > this.width + 20 || x < -40 ? 'hidden' : 'visible';
        }
        if (now >= this.length) return this.finish();
        this.raf = requestAnimationFrame(() => this.loop());
    },
    feedback(ok) {
        const fb = $('#carol-feedback'), bell = $('#carol-bell');
        fb.className = 'carol-feedback'; void fb.offsetWidth;
        fb.textContent = t(ok ? 'carol_hit' : 'carol_miss');
        fb.classList.add(ok ? 'ok' : 'bad');
        bell.classList.remove('ring', 'sour'); void bell.offsetWidth;
        bell.classList.add(ok ? 'ring' : 'sour');
        if (!ok) setTimeout(() => bell.classList.remove('sour'), 250);
    },
    press() {
        if (!this.active) return;
        const now = this.now();
        // the note that is due: the open one closest to the bell
        let best = null, bestDiff = Infinity;
        for (const n of this.notes) {
            if (n.state !== 0) continue;
            const diff = Math.abs(n.time - now);
            if (diff < bestDiff) { best = n; bestDiff = diff; }
        }
        if (best && bestDiff <= this.window) {
            best.state = 1;
            best.el.classList.add('hit');
            this.hits += 1;
            $('#carol-hits').textContent = this.hits;
            Sfx.note(best.freq, best.dur);
            this.feedback(true);
        } else {
            // a press with no note at the bell is a sour note: it spoils the next one coming (no button mashing)
            if (best && best.time - now > 0 && best.time - now < 0.45) { best.state = 2; best.el.classList.add('miss'); }
            Sfx.play('sour');
            this.feedback(false);
        }
    },
    finish() {
        if (!this.active) return;
        this.active = false;
        cancelAnimationFrame(this.raf);
        const total = this.notes.length;
        const fb = $('#carol-feedback');
        fb.className = 'carol-feedback end';
        fb.textContent = `${this.hits} / ${total}`;
        Sfx.play(this.hits / total >= this.passRatio ? 'chime' : 'defeat');
        this.endT = setTimeout(() => {
            this.close();
            if (!this.sent) { this.sent = true; post('carolDone', { hits: this.hits, total }); }
        }, 1100);
    },
    close() {
        this.active = false;
        cancelAnimationFrame(this.raf);
        clearTimeout(this.endT);
        const root = $('#carol');
        if (root.classList.contains('hidden')) return;
        root.classList.add('out');
        this.endT = setTimeout(() => root.classList.add('hidden'), 300);
    },
    /** ESC: walk away from the door */
    cancel() {
        if ($('#carol').classList.contains('hidden') || this.sent) return;
        this.sent = true;
        this.close();
        post('carolDone', { cancelled: true });
    },
};

/* ==========================================================================
   Panels open/close
   ========================================================================== */
function openPanel({ panel, data }) {
    if (panel === 'menu') Almanac.open(data);
    else if (panel === 'kitchen') { Kitchen.open(data); Sfx.play('bubble'); }
    else if (panel === 'carol') Carol.open(data);
    else if (panel === 'admin') Admin.open(data);
}
function hidePanels() {
    ['#almanac', '#kitchen', '#admin'].forEach((sel) => {
        const el = $(sel);
        if (el.classList.contains('hidden')) return;
        el.classList.add('out');
        clearTimeout(el._hideT);
        el._hideT = setTimeout(() => { if (el.classList.contains('out')) el.classList.add('hidden'); }, 240);
    });
    Stir.cancel();
    Carol.close();
}
function requestClose() {
    if (!$('#carol').classList.contains('hidden')) return Carol.cancel();
    if (Kitchen.busy || Stir.endT) return;
    hidePanels();
    post('close');
}

document.addEventListener('click', async (e) => {
    const target = e.target.closest('button, [data-close]');
    if (!target) return;
    if (target.matches('[data-close]')) return requestClose();
    if (target.dataset.tab) return Almanac.setTab(target.dataset.tab);
    if (target.dataset.claim) {
        target.disabled = true;
        Sfx.play('click');
        Almanac.update(await post('claimMilestone', { index: Number(target.dataset.claim) }));
        return;
    }
    if (target.dataset.door) {
        target.disabled = true;
        Sfx.play('chime');
        Almanac.update(await post('openAdvent', { day: Number(target.dataset.door) }));
        return;
    }
    if (target.dataset.use) {
        target.disabled = true;
        Almanac.update(await post('satchelUse', { item: target.dataset.use }));
        return;
    }
    if (target.dataset.recipe) return Kitchen.select(target.dataset.recipe);
    if (target.hasAttribute('data-bake')) { if (e.detail === 0) return; return Kitchen.bake(); }
});

document.addEventListener('mousedown', (e) => {
    if (Stir.active && e.target.closest('.stir')) Stir.press();
    else if (Carol.active && e.target.closest('.carol')) Carol.press();
});
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && (Stir.active || Carol.active)) {
        e.preventDefault();
        if (e.repeat) return;
        if (Stir.active) Stir.press(); else Carol.press();
        return;
    }
    if (e.key === 'Escape') {
        if (Stir.active) { Stir.cancel(); return; }
        requestClose();
    }
});

/* ==========================================================================
   Message router
   ========================================================================== */
const handlers = {
    init(data) {
        Object.assign(S, data);
        applyStrings();
        hydrateIcons();
    },
    prompt: (d) => Prompt.show(d),
    progress: (d) => Progress.start(d),
    progressEnd: (d) => Progress.end(d),
    notify: (d) => notify(d),
    reward: (d) => Reward.push(d),
    cheer: (d) => showCheer(d),
    effects: (d) => Effects.set(d),
    overlay: (d) => overlay(d),
    banner: (d) => banner(d),
    night: (d) => Night.update(d),
    open: (d) => openPanel(d),
    close: () => hidePanels(),
    placer: (d) => Placer.show(d),
    satchel: (list) => { if (Almanac.data) { Almanac.data.satchel = list; if (Almanac.tab === 'satchel') Almanac.render(); } },
    sfx: (d) => Sfx.play(d.name),
    clipboard: (d) => {
        const ta = $('#clipboard');
        ta.value = d.text;
        ta.select();
        document.execCommand('copy');
    },
};

window.addEventListener('message', (e) => {
    const msg = e.data || {};
    const fn = handlers[msg.action];
    if (fn) fn(msg.data);
});

/** Christmas dressing on every window: snow on top, a string of lights, a ribbon bow. */
function dress() {
    const bulbs = '<i></i>'.repeat(40);
    $$('.panel').forEach((p) => {
        if (!p.querySelector(':scope > .snowcap')) p.insertAdjacentHTML('afterbegin', `<div class="snowcap"></div><div class="lights">${bulbs}</div><div class="bow"></div>`);
    });
    $$('.reward-card, .carol-card').forEach((c) => {
        if (!c.querySelector(':scope > .snowcap')) c.insertAdjacentHTML('afterbegin', '<div class="snowcap small"></div>');
    });
}

dress();
hydrateIcons();
if (IN_GAME) post('ready');

/* ==========================================================================
   Browser preview (open html/index.html?demo=menu|kitchen|stir|carol|hud|reward in a browser)
   ========================================================================== */
const Demo = {
    respond(name, data) {
        if (name.startsWith('admin') && window.AdminDemo) return AdminDemo.respond(name, data);
        if (name === 'bake') return { result: { success: !!data.passed, label: data.passed ? 'Hearthfire Cocoa' : 'Burnt Cookie', amount: 1, cheer: data.passed ? 2 : 0 }, bakeTime: 1500 };
        if (name === 'openAdvent') {
            const door = Demo.menu.advent.doors.find((x) => x.day === data.day);
            if (door) { door.state = 'opened'; door.rewards = [{ kind: 'item', name: 'yt_candy_cane', label: 'Candy Cane', amount: 3 }]; }
            return Demo.menu;
        }
        if (name === 'claimMilestone') {
            const m = Demo.menu.milestones.find((x) => x.index === data.index);
            if (m) m.claimed = true;
            return Demo.menu;
        }
        if (name === 'satchelUse' || name === 'refreshMenu') return Demo.menu;
        return 1;
    },
};

function startDemo(strings) {
    // a snowy winter night behind the preview
    document.body.style.background = 'radial-gradient(1px 1px at 20% 30%, #fff 50%, transparent 51%) 0 0/120px 120px, radial-gradient(1.5px 1.5px at 70% 60%, #fff 50%, transparent 51%) 0 0/170px 170px, radial-gradient(ellipse at 50% 15%, #2c4a66, #0b1220 60%, #04070d)';
    const params = new URLSearchParams(location.search);
    // &shot=1: no animations, for screenshots
    if (params.get('shot')) {
        const st = document.createElement('style');
        st.textContent = '*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}';
        document.head.appendChild(st);
    }
    const mode = params.get('demo') || 'menu';
    const labels = {
        yt_frostberry: 'Frostberries', yt_wintermint: 'Winter Mint', yt_pinecone: 'Silverpine Cone', yt_cinnamon: 'Cinnamon Sticks',
        yt_sugarplum: 'Sugar Plum', yt_frost_shard: 'Frost Shard', yt_ornament: 'Yule Ornament', yt_mystery_gift: 'Mystery Gift',
        yt_candy_cane: 'Candy Cane', yt_cocoa: 'Hearthfire Cocoa', yt_wassail: 'Spiced Wassail', yt_gingerbread: 'Gingerbread Runner',
        yt_reindeer: 'Reindeer Tonic', yt_peppermint: 'Peppermint Ward', yt_starlight: 'Starlight Cordial', yt_frostveil: 'Frostveil Elixir',
        yt_burnt_cookie: 'Burnt Cookie',
    };
    const items = Object.fromEntries(Object.entries(labels).map(([k, v]) => [k, { label: v }]));
    const ing = (item, amount, have) => ({ item, label: labels[item], amount, have });
    const recipes = [
        { id: 'cocoa', item: 'yt_cocoa', label: 'Hearthfire Cocoa', description: 'Thick cocoa that warms you from the inside. Mends wounds over time.', color: '#c98a4b', ingredients: [ing('yt_sugarplum', 1, 2), ing('yt_cinnamon', 1, 3)], canBake: true },
        { id: 'wassail', item: 'yt_wassail', label: 'Spiced Wassail', description: 'A mulled cup for cold nights. Heals and hardens the skin.', color: '#ff5a3c', ingredients: [ing('yt_frostberry', 2, 1), ing('yt_cinnamon', 1, 3)], canBake: false },
        { id: 'gingerbread', item: 'yt_gingerbread', label: 'Gingerbread Runner', description: 'One bite and your feet barely touch the snow.', color: '#e2a45a', ingredients: [ing('yt_cinnamon', 2, 3), ing('yt_sugarplum', 1, 2)], canBake: true },
        { id: 'reindeer', item: 'yt_reindeer', label: 'Reindeer Tonic', description: 'Leap like a reindeer over the rooftops.', color: '#ff3b4e', ingredients: [ing('yt_pinecone', 2, 4), ing('yt_frostberry', 1, 1)], canBake: true },
        { id: 'peppermint', item: 'yt_peppermint', label: 'Peppermint Ward', description: 'Lifts every winter mischief and wards new ones away.', color: '#7dffc0', ingredients: [ing('yt_wintermint', 2, 2), ing('yt_pinecone', 1, 4)], canBake: true },
        { id: 'starlight', item: 'yt_starlight', label: 'Starlight Cordial', description: 'Reveals nearby gifts on your map.', color: '#ffd76a', ingredients: [ing('yt_frost_shard', 1, 0), ing('yt_wintermint', 1, 2), ing('yt_frostberry', 1, 1)], canBake: false },
        { id: 'frostveil', item: 'yt_frostveil', label: 'Frostveil Elixir', description: 'Become a snow spirit for a short while. Pale, cold and untouchable.', color: '#8fd8ff', ingredients: [ing('yt_frost_shard', 2, 0), ing('yt_pinecone', 1, 4)], canBake: false },
    ];
    const rw = (name, amount) => ({ kind: 'item', name, label: labels[name], amount });
    const today = Number(params.get('day') || 9);
    Demo.menu = {
        profile: { name: 'Juan Dela Cruz', cheer: 182, rank: 3, total: 214, stats: { gifts: 64, hexed: 9, carols: 31, sour: 12, bakes: 14, gathered: 40, ornaments: 37, doors: 7, foes: 22, bosses: 1 } },
        leaderboard: [{ name: 'Maria Santos', cheer: 412 }, { name: 'Pedro Reyes', cheer: 260 }, { name: 'Juan Dela Cruz', cheer: 182 }, { name: 'Ana Lopez', cheer: 120 }, { name: 'Carlo Bautista', cheer: 88 }],
        milestones: [
            { index: 1, cheer: 25, label: 'Snow Sprite', claimed: true, rewards: [rw('yt_candy_cane', 5), { kind: 'money', account: 'cash', amount: 500 }] },
            { index: 2, cheer: 75, label: 'Gift Bearer', claimed: false, rewards: [rw('yt_gingerbread', 2), rw('yt_mystery_gift', 1)] },
            { index: 3, cheer: 150, label: 'Carol Master', claimed: false, rewards: [rw('yt_peppermint', 2), rw('yt_starlight', 2)] },
            { index: 4, cheer: 300, label: 'Frostwarden', claimed: false, rewards: [rw('yt_frostveil', 2), { kind: 'money', account: 'bank', amount: 5000 }] },
            { index: 5, cheer: 500, label: 'Yule Sovereign', claimed: false, rewards: [rw('yt_mystery_gift', 3), { kind: 'money', account: 'bank', amount: 15000 }] },
        ],
        satchel: [{ name: 'yt_wintermint', label: 'Winter Mint', amount: 3 }, { name: 'yt_cocoa', label: 'Hearthfire Cocoa', amount: 1, usable: true }, { name: 'yt_candy_cane', label: 'Candy Cane', amount: 7, usable: true }, { name: 'yt_mystery_gift', label: 'Mystery Gift', amount: 2, usable: true }],
        season: true,
        event: { status: 'idle', next: '20:00' },
        advent: {
            today, days: 25, start: '12/01',
            doors: Array.from({ length: 25 }, (_, i) => {
                const day = i + 1;
                if (day < today - 2) return { day, state: 'opened', rewards: [rw(['yt_candy_cane', 'yt_ornament', 'yt_cocoa', 'yt_mystery_gift'][i % 4], 2)] };
                if (day <= today) return { day, state: 'ready' };
                return { day, state: 'locked' };
            }),
        },
        tree: {
            total: 137, stage: 2, donated: 37, minDonated: 1,
            stages: [
                { ornaments: 25, label: 'First Lights', reached: true, claimed: true, rewards: [rw('yt_candy_cane', 3)] },
                { ornaments: 100, label: 'Garlands of Gold', reached: true, claimed: true, rewards: [rw('yt_cocoa', 2), { kind: 'money', account: 'cash', amount: 1000 }] },
                { ornaments: 250, label: 'A Hundred Candles', reached: false, claimed: false, rewards: [rw('yt_mystery_gift', 1), rw('yt_reindeer', 1)] },
                { ornaments: 500, label: 'Star of the North', reached: false, claimed: false, rewards: [rw('yt_mystery_gift', 3), { kind: 'money', account: 'bank', amount: 10000 }] },
            ],
        },
    };
    handlers.init({
        items,
        recipes: recipes.map(({ have, canBake, ...r }) => r),
        mischief: [
            { name: 'frozen', label: 'Frozen Solid', description: 'A sheet of ice locks you in place.', icon: 'snowflake', duration: 6 },
            { name: 'whiteout', label: 'Whiteout', description: 'A blizzard only you can see swallows the world.', icon: 'eye', duration: 22 },
            { name: 'black_ice', label: 'Black Ice', description: 'The ground turns to glass under your boots.', icon: 'skate', duration: 25 },
            { name: 'stalker', label: 'Frostbitten Stalker', description: 'One of the frozen dead hunts you. Banish it for a Frost Shard!', icon: 'ghost', duration: 40 },
            { name: 'red_nose', label: "Rudolph's Nose", description: 'Your nose glows bright red. Everyone can see it.', icon: 'nose', duration: 60 },
            { name: 'snowbound', label: 'Snowbound', description: 'Knee-deep drifts cling to your legs. No running, no jumping.', icon: 'boot', duration: 30 },
            { name: 'eggnog', label: 'Eggnog Haze', description: 'That last cup was stronger than it looked.', icon: 'mug', duration: 30 },
            { name: 'carol_fever', label: 'Carol Fever', description: 'Your feet will not stop dancing.', icon: 'note', duration: 10 },
        ],
        cheerLabel: 'Cheer',
        strings,
    });
    const tab = params.get('tab');
    const mini = { Enabled: true, Rounds: 3, Speed: 1, ZoneSize: 0.18, MaxMisses: 2 };
    if (mode === 'menu') { if (tab) Almanac.tab = tab; openPanel({ panel: 'menu', data: Demo.menu }); }
    if (mode === 'kitchen') openPanel({ panel: 'kitchen', data: { recipes, minigame: mini } });
    if (mode === 'stir') { openPanel({ panel: 'kitchen', data: { recipes, minigame: mini } }); Stir.start({ Rounds: 3, Speed: 0.0001, ZoneSize: 0.18 }, () => {}); Stir.angle = Stir.zoneStart + 10; Stir.loop(performance.now()); }
    if (mode === 'carol') openPanel({ panel: 'carol', data: { song: params.get('song') || 'jingle', speed: Number(params.get('speed') || 1), window: 0.16, passRatio: 0.6 } });
    if (mode === 'hud') {
        Prompt.show({ key: 'E', label: 'Unwrap Gift', icon: 'gift' });
        notify({ type: 'cheer', message: 'Frostbitten banished', cheer: 2, items: [{ label: 'Frost Shard', amount: 1 }], duration: 600000 });
        notify({ type: 'mischief', title: 'Winter Mischief!', message: "Rudolph's Nose", icon: 'nose', duration: 600000 });
        notify({ type: 'item', title: 'Gathered', message: '2x Frostberries', item: 'yt_frostberry', duration: 600000 });
        showCheer({ total: 184, delta: 2 });
        Effects.set({ mischief: [{ label: "Rudolph's Nose", icon: 'nose', remaining: 42000, duration: 60000 }, { label: 'Eggnog Haze', icon: 'mug', remaining: 12000, duration: 30000 }], buffs: [{ label: 'Gingerbread Runner', item: 'yt_gingerbread', remaining: 50000, duration: 60000 }] });
        banner({ title: 'The Frost Beast Has Come', subtitle: 'Drive it off before the night swallows the realm!', style: 'boss', duration: 600000 });
        Night.update({ status: 'boss', label: 'Legion Square', wave: 3, waves: 3, alive: 4, boss: 0.62, bossLabel: 'The Frost Beast', timeLeft: 512 });
    }
    if (mode === 'reward') {
        Reward.push({ title: 'Frost-Hexed Gift', subtitle: 'A cold wind bursts out of the box!', cheer: 3, style: params.get('style') || 'frost', duration: 600000, items: [{ name: 'yt_frost_shard', label: 'Frost Shard', amount: 1 }, { name: 'yt_ornament', label: 'Yule Ornament', amount: 2 }], money: [{ account: 'cash', amount: 120 }] });
        if (!params.get('noprogress')) Progress.start({ label: 'Untying the ribbon...', duration: 600000, icon: 'gift' });
    }
    if (params.get('overlay')) overlay({ type: params.get('overlay'), active: true });
    if (mode === 'admin' && window.AdminDemo) AdminDemo.start(params);
    if (mode === 'placer') Placer.show({ title: 'Decoration', model: 'rkl_yule_wreath', turn: true, lift: true });
}

if (!IN_GAME) {
    // the preview reads its words from the real locale file, so it never drifts from the game
    const lang = new URLSearchParams(location.search).get('lang') || 'en';
    fetch(`../locales/${lang}.lua`).then((r) => r.text()).then((text) => {
        const strings = {};
        const ui = text.slice(text.indexOf('ui = {'));
        ui.replace(/^\s+([a-z_0-9]+)\s*=\s*(['"])(.*)\2,\s*$/gm, (_, key, q, value) => { strings[key] = value.replace(/\\(['"])/g, '$1'); return ''; });
        return strings;
    }).catch(() => ({})).then((strings) => {
        // admin.js is loaded after this file: start once every script has run
        const go = () => startDemo(strings);
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
    });
}
