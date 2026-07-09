/* ============================================================
   Mood "personalities": each mood is not just a palette but a
   temperament — a color, a tempo, and an agitation that drives
   how the living background breathes and moves.
============================================================ */
const MOOD_THEMES = {
    neutral: {
        bg: '#0a0a0a', panel: 'rgba(20,20,20,0.82)', panel2: 'rgba(40,40,40,0.72)',
        text: '#e0e0e0', muted: '#9e9e9e', accent: '#e0e0e0',
        accentGlow: 'rgba(224,224,224,0.25)', border: '#333333',
        danger: '#ff6b6b', success: '#a5d6a7',
        glow1: 'rgba(224,224,224,0.08)', glow2: 'rgba(100,100,100,0.10)',
        aura: [[224,224,224],[120,120,130]], agitation: 0.35, tempo: 1.0, emotion: 'listening',
        portrait: 'grayscale(1) contrast(1.05) brightness(0.9)',
        particle: 0.10, pkind: 'mote', creature: 'neutral',
    },
    dark: {
        bg: '#050505', panel: 'rgba(12,6,6,0.86)', panel2: 'rgba(24,0,0,0.74)',
        text: '#f2e8e8', muted: '#a08080', accent: '#d90404',
        accentGlow: 'rgba(217,4,4,0.45)', border: '#3a1010',
        danger: '#ff4444', success: '#c2ff7c',
        glow1: 'rgba(217,4,4,0.14)', glow2: 'rgba(138,0,0,0.20)',
        aura: [[217,4,4],[120,0,0]], agitation: 1.0, tempo: 1.7, emotion: 'seething',
        portrait: 'grayscale(0.15) contrast(1.5) brightness(0.78) sepia(0.6) hue-rotate(-25deg) saturate(3)',
        particle: 1.7, pkind: 'ember', creature: 'demon',
    },
    light: {
        bg: '#0a0a0a', panel: 'rgba(13,27,30,0.84)', panel2: 'rgba(30,58,58,0.72)',
        text: '#e8f4f8', muted: '#80a0a0', accent: '#4fc3f7',
        accentGlow: 'rgba(79,195,247,0.35)', border: '#1e3a3a',
        danger: '#ff6b6b', success: '#7ce2a5',
        glow1: 'rgba(79,195,247,0.10)', glow2: 'rgba(102,187,106,0.12)',
        aura: [[79,195,247],[102,187,106]], agitation: 0.25, tempo: 0.8, emotion: 'radiant',
        portrait: 'grayscale(0.15) brightness(1.22) contrast(0.98) saturate(1.1)',
        particle: 1.0, pkind: 'mote', creature: 'angel',
    },
    twilight: {
        bg: '#050505', panel: 'rgba(26,10,10,0.85)', panel2: 'rgba(60,10,20,0.72)',
        text: '#f8ece8', muted: '#b09080', accent: '#ff8f00',
        accentGlow: 'rgba(255,143,0,0.35)', border: '#4a2020',
        danger: '#ff4444', success: '#c2ff7c',
        glow1: 'rgba(255,143,0,0.10)', glow2: 'rgba(92,10,30,0.18)',
        aura: [[255,143,0],[92,10,30]], agitation: 0.6, tempo: 1.2, emotion: 'aching',
        portrait: 'grayscale(0.2) contrast(1.15) brightness(0.95) sepia(0.5) hue-rotate(-15deg) saturate(1.5)',
        particle: 0.5, pkind: 'ember', creature: 'twilight',
    },
    heavenly: {
        bg: '#050505', panel: 'rgba(20,16,10,0.86)', panel2: 'rgba(40,32,18,0.72)',
        text: '#fff8e7', muted: '#c2b090', accent: '#ffd54f',
        accentGlow: 'rgba(255,213,79,0.45)', border: '#4a3b28',
        danger: '#ff8a80', success: '#a5d6a7',
        glow1: 'rgba(255,213,79,0.12)', glow2: 'rgba(141,110,99,0.16)',
        aura: [[255,213,79],[255,248,231]], agitation: 0.2, tempo: 0.7, emotion: 'transcendent',
        portrait: 'grayscale(0.1) brightness(1.25) contrast(0.95) saturate(1.05)',
        particle: 1.1, pkind: 'mote', creature: 'angel',
    },
    satanic: {
        bg: '#020202', panel: 'rgba(14,0,0,0.92)', panel2: 'rgba(38,0,0,0.85)',
        text: '#ffe8e8', muted: '#b07070', accent: '#ff0000',
        accentGlow: 'rgba(255,0,0,0.55)', border: '#4a0808',
        danger: '#ff3333', success: '#c2ff7c',
        glow1: 'rgba(255,0,0,0.18)', glow2: 'rgba(80,0,0,0.24)',
        aura: [[255,0,0],[60,0,0]], agitation: 1.25, tempo: 1.9, emotion: 'infernal',
        portrait: 'grayscale(0.1) contrast(1.65) brightness(0.72) sepia(0.7) hue-rotate(-30deg) saturate(4)',
        particle: 2.2, pkind: 'ember', creature: 'demon',
    },
    ambitious: {
        bg: '#050505', panel: 'rgba(12,8,4,0.86)', panel2: 'rgba(30,18,6,0.74)',
        text: '#f5efe8', muted: '#b8a090', accent: '#ff9100',
        accentGlow: 'rgba(255,145,0,0.40)', border: '#4a2810',
        danger: '#ff6b6b', success: '#ffcc80',
        glow1: 'rgba(255,145,0,0.12)', glow2: 'rgba(191,54,12,0.16)',
        aura: [[255,145,0],[191,54,12]], agitation: 0.65, tempo: 1.3, emotion: 'hungry',
        portrait: 'grayscale(0.15) contrast(1.25) brightness(0.95) sepia(0.35) saturate(1.6)',
        particle: 1.2, pkind: 'ember', creature: 'twilight',
    },
    competitive: {
        bg: '#050505', panel: 'rgba(8,12,20,0.88)', panel2: 'rgba(16,28,48,0.76)',
        text: '#e8f0ff', muted: '#90a0c0', accent: '#00e5ff',
        accentGlow: 'rgba(0,229,255,0.45)', border: '#1a3a6a',
        danger: '#ff5252', success: '#69f0ae',
        glow1: 'rgba(0,229,255,0.12)', glow2: 'rgba(41,98,255,0.18)',
        aura: [[0,229,255],[41,98,255]], agitation: 0.75, tempo: 1.4, emotion: 'relentless',
        portrait: 'grayscale(0.1) contrast(1.35) brightness(1.05) saturate(1.4)',
        particle: 1.3, pkind: 'ember', creature: 'twilight',
    },
};

function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}
function rgbToHex([r, g, b]) {
    return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}
function luma([r, g, b]) { return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
function rgba(hex, a) { const [r, g, b] = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; }
function creatureFor(name, accent) {
    const low = name.toLowerCase();
    if (['satanic','dark','violent','nihilistic','furious','infernal'].includes(low)) return 'demon';
    if (['heavenly','light','spiritual','tender','hopeful','peaceful','transcendent'].includes(low)) return 'angel';
    return (accent[0] - (accent[1] + accent[2]) / 2) > 40 ? 'demon' : (accent[1] + accent[2] > accent[0] + 40 ? 'angel' : 'twilight');
}
function portraitFilter(creature, accent, bg) {
    if (creature === 'demon') return 'grayscale(0.15) contrast(1.5) brightness(0.78) sepia(0.6) hue-rotate(-25deg) saturate(3)';
    if (creature === 'angel') return 'grayscale(0.15) brightness(1.22) contrast(0.98) saturate(1.1)';
    return 'grayscale(0.2) contrast(1.15) brightness(0.95) sepia(0.4) saturate(1.3)';
}
function emotionFor(name) {
    const table = { heavenly: 'transcendent', satanic: 'infernal', ambitious: 'hungry', competitive: 'relentless', dark: 'seething', light: 'radiant', twilight: 'aching', neutral: 'listening' };
    return table[name.toLowerCase()] || name.toLowerCase();
}
function buildTheme(name, palette) {
    if (!Array.isArray(palette) || palette.length < 5) return MOOD_THEMES.neutral;
    const [bg, panel, text, accent, accent2] = palette.map(c => c.toLowerCase());
    const accentRgb = hexToRgb(accent);
    const accent2Rgb = hexToRgb(accent2);
    const bgRgb = hexToRgb(bg);
    const creature = creatureFor(name, accentRgb);
    const pkind = creature === 'demon' ? 'ember' : 'mote';
    let agitation = creature === 'demon' ? 1.0 : creature === 'angel' ? 0.25 : 0.6;
    if (luma(accentRgb) > 180) agitation = Math.max(0.2, agitation - 0.15);
    const tempo = 0.8 + agitation * 0.9;
    return {
        bg, panel: rgba(panel, 0.84),
        panel2: rgba(luma(hexToRgb(panel)) > 60 ? accent2 : panel, 0.72),
        text, muted: rgba(accent2, 0.75), accent,
        accentGlow: rgba(accent, 0.4), accent2, border: accent2,
        danger: luma(bgRgb) < 40 ? '#ff5252' : '#c62828',
        success: luma(bgRgb) < 40 ? '#69f0ae' : '#2e7d32',
        glow1: rgba(accent, 0.12), glow2: rgba(accent2, 0.16),
        aura: [accentRgb, accent2Rgb],
        agitation, tempo,
        emotion: emotionFor(name),
        portrait: portraitFilter(creature, accentRgb, bgRgb),
        particle: tempo * 0.8, pkind, creature,
    };
}

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let currentMood = MOOD_THEMES.neutral;

function applyMood(moodName, palette) {
    let t = MOOD_THEMES[moodName] || MOOD_THEMES.neutral;
    if (palette && Array.isArray(palette) && palette.length >= 5) {
        t = buildTheme(moodName, palette);
    }
    currentMood = t;
    const root = document.documentElement;
    root.style.setProperty('--bg', t.bg);
    root.style.setProperty('--panel', t.panel);
    root.style.setProperty('--panel-2', t.panel2);
    root.style.setProperty('--text', t.text);
    root.style.setProperty('--muted', t.muted);
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent2', t.accent2);
    root.style.setProperty('--accent-glow', t.accentGlow);
    root.style.setProperty('--border', t.border);
    root.style.setProperty('--danger', t.danger);
    root.style.setProperty('--success', t.success);
    root.style.setProperty('--mood-glow-1', t.glow1);
    root.style.setProperty('--mood-glow-2', t.glow2);
    root.style.setProperty('--portrait-filter', t.portrait);

    document.body.dataset.mood = t.creature === 'demon' ? 'dark'
        : t.creature === 'angel' ? 'light'
        : t.creature === 'twilight' ? 'twilight' : 'neutral';

    const emo = document.getElementById('emotion');
    const word = document.getElementById('emotion-word');
    if (emo && word) {
        emo.classList.add('show');
        word.textContent = t.emotion;
    }
    const beatDuration = Math.max(0.28, 1.05 - t.agitation * 0.55);
    root.style.setProperty('--beat-duration', beatDuration.toFixed(2) + 's');
    if (typeof aura !== 'undefined') aura.surge(t.creature === 'demon' ? 2.0 : 1.4);

    if (typeof setRuntimeImageQueries === 'function' && Array.isArray(window.runtimeImageQueries)) {
        setRuntimeImageQueries(window.runtimeImageQueries);
    }
}

/* ============================================================
   Living aura canvas: drifting orbs and mood particles.
============================================================ */
const canvas = document.getElementById('aura');
const ctx = canvas && canvas.getContext('2d');
const aura = (function () {
    if (!canvas || !ctx) return { surge: () => {}, seed: () => {} };
    let W, H, dpr;
    let orbs = [];
    let particles = [];
    let energy = 0.35;
    let breath = 0;
    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth * dpr;
        H = innerHeight * dpr;
        canvas.width = W; canvas.height = H;
        canvas.style.width = innerWidth + 'px';
        canvas.style.height = innerHeight + 'px';
        seed();
    }
    function seed() {
        orbs = [];
        for (let i = 0; i < 18; i++) {
            orbs.push({
                x: Math.random(), y: Math.random(),
                vx: (Math.random() - 0.5) * 0.0004,
                vy: (Math.random() - 0.5) * 0.0004,
                phase: Math.random() * Math.PI * 2,
                size: (0.08 + Math.random() * 0.18),
                tone: Math.random() > 0.5,
            });
        }
        particles = [];
    }
    resize();
    addEventListener('resize', () => { resize(); repositionGhosts(); });
    function surge(amount) { energy = Math.min(2.2, energy + amount); }
    let last = performance.now();
    function frame(now) {
        const dt = Math.min(50, now - last); last = now;
        const t = currentMood;
        const tempo = t.tempo, agit = t.agitation;
        breath += dt * 0.0009 * tempo;
        energy *= Math.pow(0.985, dt / 16);
        document.documentElement.style.setProperty('--breath', (Math.sin(breath) * (0.5 + energy * 0.5)).toFixed(3));
        const amp = Math.pow(agit, 1.6) * (0.5 + energy) * 4.5;
        if (amp > 0.4) {
            document.documentElement.style.setProperty('--shake-x', ((Math.random() - 0.5) * amp).toFixed(2) + 'px');
            document.documentElement.style.setProperty('--shake-y', ((Math.random() - 0.5) * amp).toFixed(2) + 'px');
        } else {
            document.documentElement.style.setProperty('--shake-x', '0px');
            document.documentElement.style.setProperty('--shake-y', '0px');
        }
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        const isDark = t.creature === 'demon';
        const bright = t.creature === 'angel' ? 1.6 : 1.0;
        for (const o of orbs) {
            o.phase += dt * 0.001 * tempo;
            const jitter = agit * 0.00016;
            o.x += o.vx * tempo + Math.sin(o.phase * 1.3) * jitter;
            o.y += o.vy * tempo + Math.cos(o.phase) * jitter;
            if (o.x < -0.2) o.x = 1.2; if (o.x > 1.2) o.x = -0.2;
            if (o.y < -0.2) o.y = 1.2; if (o.y > 1.2) o.y = -0.2;
            const par = (o.tone ? 1 : -1) * 0.03;
            const cx = (o.x + (mx - 0.5) * par) * W;
            const cy = (o.y + (my - 0.5) * par) * H;
            const rr = o.size * Math.min(W, H);
            const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
            const [r, g, b] = t.aura[o.tone ? 0 : 1];
            const baseA = 0.05 + energy * 0.04;
            grad.addColorStop(0, `rgba(${r},${g},${b},${baseA * bright})`);
            grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.fill();
        }
        let spawnAcc = t.particle * (0.8 + energy * 0.7);
        if (isDark && energy > 1.2) spawnAcc *= 1.35;
        while (spawnAcc > 0) {
            spawnAcc -= 1;
            if (particles.length < 260) particles.push(makeParticle(t));
        }
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.life += dt;
            if (p.life >= p.max) { particles.splice(i, 1); continue; }
            if (p.kind === 'ember') {
                p.vx += (Math.random() - 0.5) * 0.06 * (0.5 + energy);
                p.vy += (Math.random() - 0.5) * 0.06 * (0.5 + energy) - 0.004;
            } else {
                p.vy -= 0.0006 * dt;
                p.x += Math.sin((p.life + p.seed) * 0.002) * 0.12;
            }
            p.x += p.vx * dt; p.y += p.vy * dt;
            const k = 1 - p.life / p.max;
            const flick = p.kind === 'ember' ? (0.4 + Math.random() * 0.6) : 1;
            const a = k * p.alpha * flick * bright;
            const [r, g, b] = p.color;
            const rr = p.size * (p.kind === 'ember' ? 1 : 1 + (1 - k) * 1.5);
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr);
            grad.addColorStop(0, `rgba(${r},${g},${b},${a})`);
            grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, rr, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
        requestAnimationFrame(frame);
    }
    function makeParticle(t) {
        const ember = t.pkind === 'ember';
        const color = t.aura[Math.floor(Math.random() * t.aura.length)];
        if (ember) {
            return {
                kind: 'ember',
                x: Math.random() * W, y: (0.3 + Math.random() * 0.7) * H,
                vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
                size: (2 + Math.random() * 5) * dprScale(), alpha: 0.5 + Math.random() * 0.4,
                life: 0, max: 700 + Math.random() * 1100, seed: Math.random() * 1000, color,
            };
        }
        return {
            kind: 'mote',
            x: Math.random() * W, y: H + Math.random() * 40,
            vx: (Math.random() - 0.5) * 0.02, vy: -(0.02 + Math.random() * 0.03),
            size: (2 + Math.random() * 6) * dprScale(), alpha: 0.35 + Math.random() * 0.4,
            life: 0, max: 5000 + Math.random() * 6000, seed: Math.random() * 1000, color,
        };
    }
    function dprScale() { return Math.min(window.devicePixelRatio || 1, 2); }
    if (!prefersReduced) requestAnimationFrame(frame);
    return { surge, seed };
})();

let mx = 0.5, my = 0.5;
function updatePointer(x, y) {
    mx = x / innerWidth;
    my = y / innerHeight;
}
addEventListener('mousemove', e => updatePointer(e.clientX, e.clientY));
addEventListener('touchmove', e => {
    if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
}, { passive: true });

/* ============================================================
   GHOSTS — the actual searched people, summoned into the background.
============================================================ */
const ghostField = document.getElementById('ghost-field');
const summoned = new Set();
const revealFaces = [];
const MAX_GHOSTS = 12;

function clearGhosts() {
    if (!ghostField) return;
    ghostField.querySelectorAll('.ghost').forEach(g => {
        g.classList.remove('show');
        g.remove();
    });
    summoned.clear();
}

function repositionGhosts() {
    if (!ghostField) return;
    ghostField.querySelectorAll('.ghost').forEach(g => {
        // On very small screens, keep ghosts out of the central card area.
        const rect = g.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const card = document.getElementById('card')?.getBoundingClientRect();
        if (card && cx > card.left - 10 && cx < card.right + 10 && cy > card.top - 10 && cy < card.bottom + 10) {
            const newPos = ghostPosition(hashName(g.querySelector('.nameplate')?.textContent || ''));
            g.style.left = newPos.x + 'vw';
            g.style.top = newPos.y + 'vh';
        }
    });
}

function hashName(name) {
    let h = 2166136261;
    for (let i = 0; i < name.length; i++) { h ^= name.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
}

function accentColor() {
    return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#e0e0e0';
}

function silhouetteDataURI(name) {
    const h = hashName(name);
    const hw = 24 + (h % 9);
    const eye = 8 + ((h >> 3) % 4);
    const c = accentColor();
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'>
        <defs><radialGradient id='g' cx='50%' cy='44%' r='60%'>
          <stop offset='0%' stop-color='${c}' stop-opacity='0.55'/>
          <stop offset='70%' stop-color='${c}' stop-opacity='0.10'/>
          <stop offset='100%' stop-color='${c}' stop-opacity='0'/>
        </radialGradient></defs>
        <path d='M60 30 C ${60-hw} 30 ${60-hw} 68 60 82 C ${60+hw} 68 ${60+hw} 30 60 30 Z' fill='url(#g)'/>
        <circle cx='${60-eye}' cy='50' r='3' fill='${c}' opacity='0.55'/>
        <circle cx='${60+eye}' cy='50' r='3' fill='${c}' opacity='0.55'/>
    </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

async function fetchPortrait(name) {
    try {
        const url = 'https://en.wikipedia.org/api/rest_v1/page/summary/'
            + encodeURIComponent(name) + '?redirect=true';
        const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
        if (!res.ok) return null;
        const data = await res.json();
        return data.thumbnail && data.thumbnail.source ? data.thumbnail.source : null;
    } catch { return null; }
}

function ghostPosition(h) {
    // Ghosts live on z-index -2, below the card — a position under the card is
    // invisible. Re-roll until the ghost's center lands clear of the card.
    // Unsigned shift: h is a uint32, and a signed `>>` would make y negative
    // (offscreen) for half of all names.
    let x = 8 + (h % 84);
    let y = 8 + ((h >>> 4) % 84);
    const card = document.getElementById('card')?.getBoundingClientRect();
    if (!card) return { x, y };

    // On narrow mobile screens the card often fills almost the whole width, so
    // reserve a safe margin and prefer the top/bottom strips.
    const isMobile = innerWidth <= 640;
    const margin = isMobile ? Math.max(12, card.width * 0.06) : 30;

    const inCard = (xv, yv) => {
        const px = xv / 100 * innerWidth;
        const py = yv / 100 * innerHeight;
        return px > card.left - margin && px < card.right + margin
            && py > card.top - margin && py < card.bottom + margin;
    };
    for (let tries = 0; inCard(x, y) && tries < 20; tries++) {
        if (isMobile && Math.random() < 0.5) {
            // Prefer top or bottom edge bands on phones.
            x = 8 + Math.random() * 84;
            y = Math.random() < 0.5 ? 4 + Math.random() * 14 : 82 + Math.random() * 12;
        } else {
            x = 4 + Math.random() * 92;
            y = 4 + Math.random() * 92;
        }
    }
    if (inCard(x, y)) {
        // Card fills nearly the whole viewport — use the wider side band.
        const leftBand = card.left / innerWidth * 100;
        const rightStart = card.right / innerWidth * 100;
        if (isMobile || leftBand + (100 - rightStart) < 18) {
            // No side room: park at top or bottom.
            x = 10 + Math.random() * 80;
            y = Math.random() < 0.5 ? 5 + Math.random() * 12 : 83 + Math.random() * 10;
        } else {
            x = leftBand >= (100 - rightStart)
                ? Math.max(3, leftBand / 2)
                : Math.min(97, rightStart + (100 - rightStart) / 2);
            y = 8 + Math.random() * 84;
        }
    }
    return { x: Math.max(2, Math.min(98, x)), y: Math.max(2, Math.min(98, y)) };
}

function summon(name) {
    if (!ghostField || summoned.has(name)) return;
    summoned.add(name);
    const wrapper = document.createElement('div');
    wrapper.className = 'ghost';
    const h = hashName(name);
    const size = 90 + (h % 90);
    wrapper.style.setProperty('--gsize', size + 'px');
    const pos = ghostPosition(h);
    wrapper.style.left = pos.x + 'vw';
    wrapper.style.top = pos.y + 'vh';
    wrapper.style.transitionDelay = (h % 700) + 'ms';
    const img = document.createElement('img');
    img.className = 'portrait';
    img.alt = name;
    img.src = silhouetteDataURI(name);
    const halo = document.createElement('div');
    halo.className = 'halo';
    const nameplate = document.createElement('div');
    nameplate.className = 'nameplate';
    nameplate.textContent = name;
    wrapper.appendChild(halo);
    wrapper.appendChild(img);
    wrapper.appendChild(nameplate);
    ghostField.appendChild(wrapper);
    requestAnimationFrame(() => wrapper.classList.add('show'));
    if (ghostField.children.length > MAX_GHOSTS) {
        const old = [...ghostField.children].find(c => !c.dataset.vanishing);
        if (old) {
            old.dataset.vanishing = '1';
            old.classList.remove('show');
            setTimeout(() => old.remove(), 1200);
        }
    }
    fetchPortrait(name).then(src => {
        if (!src) return;
        const probe = new Image();
        probe.onload = () => {
            img.src = src;
            revealFaces.push({ name, src });
        };
        probe.onerror = () => {};
        probe.src = src;
    });
}

/* ============================================================
   MANIFESTATIONS — the mood made flesh.
============================================================ */
const manifestField = document.getElementById('manifest-field');
let running = false;
let manifestTimer = null;

const IMG_QUERIES = {
    demon: [
        'demon monster art', 'horror creature dark', 'satanic demon painting',
        'nightmare creature', 'grotesque demon sculpture', 'hellfire painting',
        'macabre dark art', 'gothic horror painting', 'possessed figure art',
        'black metal album art demon', 'inferno painting',
    ],
    angel: [
        'paradise heaven painting', 'Renaissance fresco angel', 'serene landscape sunrise',
        'stained glass window cathedral', 'Madonna Renaissance painting',
        'calm ocean sunset painting', 'peaceful meadow painting',
        'baroque church ceiling', 'angelic light rays',
    ],
    twilight: [
        'dramatic stormy sky painting', 'romantic sunset painting',
        'lonely mountain landscape', 'noir city night rain',
        'mysterious foggy forest', 'candlelight baroque painting',
        'melancholic oil painting', 'twilight cityscape painting',
    ],
    neutral: [
        'abstract monochrome art', 'minimalist ink wash painting',
        'geometric abstract art', 'misty grayscale landscape',
    ],
};
const imgPools = {};
const imgLoading = {};
let runtimeQueries = null;

async function commonsSearch(query, limit = 12) {
    const url = 'https://commons.wikimedia.org/w/api.php'
        + '?action=query&generator=search&gsrnamespace=6'
        + `&gsrsearch=${encodeURIComponent(query)}&gsrlimit=${limit}`
        + '&prop=imageinfo&iiprop=url|mime&iiurlwidth=700&format=json&origin=*';
    try {
        const res = await fetch(url);
        if (!res.ok) return [];
        const data = await res.json();
        const pages = (data.query && data.query.pages) || {};
        const out = [];
        for (const k in pages) {
            const ii = pages[k].imageinfo && pages[k].imageinfo[0];
            if (!ii) continue;
            if (!/^image\/(jpeg|png|webp)/.test(ii.mime || '')) continue;
            const src = ii.thumburl || ii.url;
            if (src) out.push(src);
        }
        return out;
    } catch { return []; }
}

function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

async function loadPool(key) {
    if (imgPools[key]?.length || imgLoading[key]) return;
    imgLoading[key] = true;
    const queries = (key === 'runtime' && runtimeQueries?.length)
        ? shuffle(runtimeQueries.slice()).slice(0, 3)
        : shuffle(IMG_QUERIES[key].slice()).slice(0, 3);
    const batches = await Promise.all(queries.map(q => commonsSearch(q, 12)));
    let flat = shuffle([].concat(...batches));
    if (key === 'runtime' && !flat.length && runtimeQueries?.length > queries.length) {
        const rest = runtimeQueries.filter(q => !queries.includes(q));
        const more = await Promise.all(rest.map(q => commonsSearch(q, 12)));
        flat = shuffle([].concat(...more));
    }
    if (key === 'runtime' && !flat.length) {
        // Agent queries found nothing on Commons — fall back to the mood preset pools.
        runtimeQueries = null;
        imgLoading[key] = false;
        loadPool(currentImageKey());
        return;
    }
    imgPools[key] = flat;
    imgLoading[key] = false;
    flat.slice(0, 16).forEach(src => { const im = new Image(); im.src = src; });
}

function pickImage(key) {
    const pool = imgPools[key];
    if (!pool || !pool.length) { loadPool(key); return null; }
    return pool[Math.floor(Math.random() * pool.length)];
}

function currentImageKey() {
    if (runtimeQueries?.length) return 'runtime';
    const creature = currentMood && currentMood.creature;
    return IMG_QUERIES[creature] ? creature : 'neutral';
}

function setRuntimeImageQueries(queries) {
    if (!Array.isArray(queries) || !queries.length) return;
    runtimeQueries = queries.filter(q => typeof q === 'string' && q.trim());
    imgPools.runtime = [];
    imgLoading.runtime = false;
    loadPool('runtime');
}

function spawnScare() {
    const src = pickImage(currentImageKey());
    if (!src) return;
    const big = Math.random() < 0.34;
    const isMobile = innerWidth <= 640;
    // Keep demon scares smaller on phones so they do not cover the card.
    const size = big
        ? (isMobile ? innerHeight * 0.45 : innerHeight * (0.55 + Math.random() * 0.4))
        : (isMobile ? 90 + Math.random() * 110 : 130 + Math.random() * 200);
    const el = document.createElement('div');
    el.className = 'manifest scare';
    el.style.width = el.style.height = size + 'px';
    el.style.left = (big ? 40 + Math.random() * 20 : 8 + Math.random() * 84) + 'vw';
    el.style.top  = (big ? 38 + Math.random() * 22 : 14 + Math.random() * 68) + 'vh';
    const img = new Image();
    img.className = 'm-img';
    img.src = src;
    img.onerror = () => el.remove();
    const inner = document.createElement('div');
    inner.className = 'inner';
    inner.appendChild(img);
    el.appendChild(inner);
    manifestField.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    aura.surge(big ? 2.2 : 1.1);
    beat();
    const life = big ? 420 + Math.random() * 520 : 600 + Math.random() * 1100;
    setTimeout(() => { el.classList.add('vanish'); setTimeout(() => el.remove(), 200); }, life);
}

function spawnHarmony() {
    if (manifestField.querySelectorAll('.harmony').length > 8) return;
    const src = pickImage(currentImageKey());
    if (!src) return;
    const size = 120 + Math.random() * 220;
    const el = document.createElement('div');
    el.className = 'manifest harmony';
    el.style.width = el.style.height = size + 'px';
    const startTop = 12 + Math.random() * 72;
    el.style.left = (6 + Math.random() * 88) + 'vw';
    el.style.top = startTop + 'vh';
    el.style.setProperty('--hmax', (0.32 + Math.random() * 0.34).toFixed(2));
    const img = new Image();
    img.className = 'm-img';
    img.src = src;
    img.onerror = () => el.remove();
    const inner = document.createElement('div');
    inner.className = 'inner';
    inner.appendChild(img);
    el.appendChild(inner);
    manifestField.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    const dur = 9000 + Math.random() * 7000;
    requestAnimationFrame(() => { el.style.top = (startTop - 5 - Math.random() * 6) + 'vh'; });
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 2600); }, dur);
}

function spawnTurbulence() {
    const src = pickImage(currentImageKey());
    if (!src) return;
    const size = 180 + Math.random() * 260;
    const el = document.createElement('div');
    el.className = 'manifest turbulence';
    el.style.width = el.style.height = size + 'px';
    el.style.left = (10 + Math.random() * 80) + 'vw';
    el.style.top = (15 + Math.random() * 70) + 'vh';
    const img = new Image();
    img.className = 'm-img';
    img.src = src;
    img.onerror = () => el.remove();
    const inner = document.createElement('div');
    inner.className = 'inner';
    inner.appendChild(img);
    el.appendChild(inner);
    manifestField.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    aura.surge(0.9);
    beat();
    const life = 500 + Math.random() * 700;
    setTimeout(() => { el.classList.add('vanish'); setTimeout(() => el.remove(), 220); }, life);
}

function spawnManifestation() {
    if (!running || prefersReduced) return;
    const t = currentMood || MOOD_THEMES.neutral;
    const creature = t.creature;
    const agit = t.agitation || 0.35;
    if (creature === 'demon') spawnScare();
    else if (agit > 0.7) spawnTurbulence();
    else if (creature === 'angel' || creature === 'twilight') spawnHarmony();
}

function scheduleManifest() {
    if (!running) return;
    const t = currentMood || MOOD_THEMES.neutral;
    const creature = t.creature;
    const agit = t.agitation || 0.35;
    let delay;
    if (creature === 'demon') delay = 700 + Math.random() * 1900;
    else if (agit > 0.7) delay = 900 + Math.random() * 1400;
    else if (creature === 'angel') delay = 1600 + Math.random() * 2600;
    else if (creature === 'twilight') delay = 2400 + Math.random() * 3200;
    else delay = 2500 + Math.random() * 2500;
    manifestTimer = setTimeout(() => { spawnManifestation(); scheduleManifest(); }, delay);
}

function startManifestations() {
    running = true;
    loadPool(currentImageKey());
    clearTimeout(manifestTimer);
    scheduleManifest();
}
function stopManifestations() {
    running = false;
    clearTimeout(manifestTimer);
}

/* ============================================================
   UI + streaming
============================================================ */
const textarea = document.getElementById('reflection');
const counter = document.getElementById('word-count');
const submitBtn = document.getElementById('submit-btn');
const statusBox = document.getElementById('status');
const progressLog = document.getElementById('progress-log');
const phasesEl = document.getElementById('phases');
const exampleContainer = document.getElementById('example-bubbles-container');
const judgeSelect = document.getElementById('judge');

let exampleElements = [];
let exampleTimers = [];
let exampleActive = false;

function randomBubblePosition() {
    const isMobile = innerWidth <= 640;
    const pad = isMobile ? 8 : 4;
    const roll = Math.random();
    let x, y;
    if (roll < 0.35) {
        const cx = 50, cy = 48;
        // Keep the ring wider on small screens so bubbles avoid the card.
        const innerR = isMobile ? 42 : 30;
        const outerR = isMobile ? 54 : 46;
        const r = innerR + Math.random() * (outerR - innerR);
        const a = Math.random() * Math.PI * 2;
        x = cx + r * Math.cos(a);
        y = cy + (r * 0.7) * Math.sin(a);
    } else if (roll < 0.7) {
        x = pad + Math.random() * (100 - 2 * pad);
        y = pad + Math.random() * (100 - 2 * pad);
    } else {
        const edge = Math.floor(Math.random() * 4);
        switch (edge) {
            case 0: x = Math.random() * 100; y = pad; break;
            case 1: x = 100 - pad; y = Math.random() * 100; break;
            case 2: x = Math.random() * 100; y = 100 - pad; break;
            default: x = pad; y = Math.random() * 100; break;
        }
    }
    return {
        x: Math.max(pad, Math.min(100 - pad, x)),
        y: Math.max(pad, Math.min(100 - pad, y))
    };
}

function clearExamples() {
    exampleTimers.forEach(clearTimeout);
    exampleTimers = [];
    exampleElements.forEach(el => {
        el.classList.remove('show');
        setTimeout(() => el.remove(), 800);
    });
    exampleElements = [];
}

function spawnBubble(profile, visible = true) {
    const el = document.createElement('button');
    el.className = 'example-bubble' + (visible ? ' show' : '');
    el.type = 'button';
    el.dataset.example = profile.text;
    el.setAttribute('aria-label', `Load example profile: ${profile.label}`);
    const pos = randomBubblePosition();
    el.style.left = pos.x + 'vw';
    el.style.top = pos.y + 'vh';
    el.style.setProperty('--bubble-orb', bubbleGradientFor(profile.mood, profile.palette));
    const dur = 22 + Math.random() * 26;
    const delay = Math.random() * -dur;
    el.style.animationDuration = `${dur}s`;
    el.style.animationDelay = `${delay}s`;
    const emoji = document.createElement('span');
    emoji.className = 'emoji';
    emoji.textContent = profile.emoji || '✦';
    const label = document.createElement('span');
    label.className = 'label';
    label.textContent = profile.label;
    el.appendChild(emoji);
    el.appendChild(label);
    el.addEventListener('click', () => {
        textarea.value = el.dataset.example || '';
        updateCounter();
        textarea.focus();
    });
    exampleContainer.appendChild(el);
    exampleElements.push(el);
    return el;
}

function nudgeBubbles() {
    exampleElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const cx = (rect.left + rect.width / 2) / innerWidth * 100;
        const cy = (rect.top + rect.height / 2) / innerHeight * 100;
        const stale = Math.random() < 0.25;
        if (stale || cx < -15 || cx > 115 || cy < -15 || cy > 115) {
            const pos = randomBubblePosition();
            el.classList.remove('show');
            setTimeout(() => {
                el.style.transition = 'none';
                el.style.left = pos.x + 'vw';
                el.style.top = pos.y + 'vh';
                el.offsetHeight;
                el.style.transition = '';
                requestAnimationFrame(() => el.classList.add('show'));
            }, 1600);
        }
    });
}

function startExampleBubbles() {
    if (exampleActive) return;
    exampleActive = true;
    exampleContainer.classList.remove('hidden');

    function visibleLabels() {
        const labels = new Set();
        exampleElements.forEach(e => labels.add(e.querySelector('.label')?.textContent?.trim()));
        return labels;
    }

    let queue = shuffle(EXAMPLE_PROFILES.slice());
    function nextProfile(excludeLabel = null) {
        const visible = visibleLabels();
        if (excludeLabel) visible.add(excludeLabel);

        // Make sure the queue only contains profiles not currently visible.
        queue = queue.filter(p => !visible.has(p.label));

        if (!queue.length) {
            const available = EXAMPLE_PROFILES.filter(p => !visible.has(p.label));
            queue = shuffle(available.length ? available.slice() : EXAMPLE_PROFILES.slice());
        }

        const pickIndex = Math.floor(Math.random() * queue.length);
        const [pick] = queue.splice(pickIndex, 1);
        return pick;
    }

    const groupSize = Math.min(6, EXAMPLE_PROFILES.length);
    for (let i = 0; i < groupSize; i++) {
        const profile = nextProfile();
        const t = setTimeout(() => spawnBubble(profile, true), 300 + i * 550);
        exampleTimers.push(t);
    }

    const cycle = () => {
        if (!exampleActive) return;
        if (exampleElements.length < groupSize) {
            // Initial staggered spawns may still be pending — try again shortly.
            exampleTimers.push(setTimeout(cycle, 1000));
            return;
        }
        const outIdx = Math.floor(Math.random() * exampleElements.length);
        const outEl = exampleElements[outIdx];
        const outLabel = outEl.querySelector('.label')?.textContent?.trim();
        outEl.classList.remove('show');
        const removeT = setTimeout(() => {
            if (!exampleActive) return;
            const idx = exampleElements.indexOf(outEl);
            if (idx >= 0) exampleElements.splice(idx, 1);
            outEl.remove();
            const profile = nextProfile(outLabel);
            const fresh = spawnBubble(profile, false);
            requestAnimationFrame(() => fresh.classList.add('show'));
        }, 2200);
        exampleTimers.push(removeT);
        exampleTimers.push(setTimeout(cycle, 6000 + Math.random() * 5000));
    };
    exampleTimers.push(setTimeout(cycle, 3000));
    exampleTimers.push(setInterval(nudgeBubbles, 12000));
}

function stopExampleBubbles() {
    exampleActive = false;
    exampleTimers.forEach(clearTimeout);
    exampleTimers = exampleTimers.filter(t => typeof t === 'number');
    clearExamples();
}

function setExamplesVisible(visible) {
    if (visible) startExampleBubbles();
    else stopExampleBubbles();
}

function countWords(text) { const m = text.trim().match(/\b\w+\b/g); return m ? m.length : 0; }
function updateCounter() {
    const n = countWords(textarea.value);
    counter.textContent = `${n} / 1000 words`;
    counter.classList.toggle('over', n > 1000);
    submitBtn.disabled = n === 0 || n > 1000;
}
textarea.addEventListener('input', updateCounter);
updateCounter();

async function loadJudges() {
    if (!judgeSelect) return;
    try {
        const res = await fetch('/api/judges');
        if (res.status === 401) {
            window.location.href = '/login';
            return;
        }
        const data = await res.json().catch(() => ({ judges: [] }));
        const judges = Array.isArray(data.judges) ? data.judges : [];
        judgeSelect.innerHTML = '';
        for (const judge of judges) {
            const opt = document.createElement('option');
            opt.value = judge.id || '';
            opt.textContent = judge.name || 'Unknown';
            judgeSelect.appendChild(opt);
        }
        // Pre-select a judge forwarded from the intro page.
        try {
            const forwarded = sessionStorage.getItem('lifecompass_selected_judge');
            if (forwarded) {
                judgeSelect.value = forwarded;
                sessionStorage.removeItem('lifecompass_selected_judge');
            }
        } catch {}
        // Also respect an explicit ?judge= URL parameter.
        const params = new URLSearchParams(window.location.search);
        const urlJudge = params.get('judge');
        if (urlJudge) {
            const exists = [...judgeSelect.options].some(o => o.value === urlJudge);
            if (exists) judgeSelect.value = urlJudge;
        }
    } catch (err) {
        // Leave the default None option in place if the backend is unreachable.
    }
}
loadJudges();

function setStatus(html, type) { statusBox.innerHTML = html; statusBox.className = 'status active ' + type; }
function clearStatus() { statusBox.className = 'status'; statusBox.innerHTML = ''; }
function clearLog() { progressLog.innerHTML = ''; }
function escapeHtml(text) { const d = document.createElement('div'); d.textContent = text; return d.innerHTML; }

const noiseState = { names: [], fragments: [] };
function updateNoiseState(text, names) {
    if (names && names.length) noiseState.names.push(...names);
    const interesting = /(?:Searching(?: for)?|Found candidate[s]?:|Distilling|Reading about|Searching:|Considering)\s+(.{4,80})/;
    const m = text.match(interesting);
    if (m) { const chunk = m[1].trim().replace(/[…\.]+$/, ''); if (chunk && !noiseState.fragments.includes(chunk)) noiseState.fragments.push(chunk); }
}
function reflectionWords() {
    const stop = new Set(['i','me','my','myself','we','our','you','your','it','they','them','this','that','these','those','am','is','are','was','were','be','been','being','have','has','had','do','does','did','will','would','could','should','to','of','in','for','on','with','at','from','as','and','but','or','so','because','a','an','the','no','not','just','very','too','here','there','then','now','still','really']);
    return (textarea.value || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !stop.has(w));
}
function buildNoiseLine(currentNames = []) {
    const words = reflectionWords();
    if (words.length >= 3) {
        const pick = (n) => {
            const out = [];
            const pool = words.slice();
            for (let i = 0; i < n && pool.length; i++) {
                const idx = Math.floor(Math.random() * pool.length);
                out.push(pool[idx]);
                pool.splice(idx, 1);
            }
            return out;
        };
        const [a, b, c] = pick(3);
        return `${a} ${b} ${c}…`;
    }
    const fb = ['The compass needle twitches…','Waiting for the signal to resolve…','The page holds its breath…','Somewhere, a pattern forms…'];
    return fb[Math.floor(Math.random()*fb.length)];
}

function appendLog(text, names = []) {
    const displayText = text === 'Still thinking…' ? buildNoiseLine(names) : text;
    let html = escapeHtml(displayText);
    if (names && names.length) {
        names.forEach(name => {
            const safe = escapeHtml(name);
            html = html.replace(new RegExp(`\\b${safe.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}\\b`, 'g'), `<span class="person">${safe}</span>`);
        });
    }
    const li = document.createElement('li');
    li.innerHTML = `<span class="dot"></span>${html}`;
    progressLog.appendChild(li);
    progressLog.scrollTop = progressLog.scrollHeight;
}

const PHASES = ['orient','search','distill','write'];
let phaseIdx = -1;
function setPhase(name) {
    const i = PHASES.indexOf(name);
    if (i < 0 || i <= phaseIdx) return;
    phaseIdx = i;
    document.querySelectorAll('.phase').forEach((el, idx) => {
        el.classList.toggle('done', idx < i);
        el.classList.toggle('active', idx === i);
    });
}
function phaseFromText(text) {
    const t = text.toLowerCase();
    if (t.includes('search') || t.includes('looking for') || t.includes('candidate')) return 'search';
    if (t.includes('distill') || t.includes('composite') || t.includes('persona')) return 'distill';
    if (t.includes('write') || t.includes('report')) return 'write';
    return null;
}

const heart = document.getElementById('heart');
function beat() {
    if (!heart) return;
    heart.classList.remove('beat');
    void heart.offsetWidth;
    heart.classList.add('beat');
    setTimeout(() => heart.classList.remove('beat'), 1400);
}

submitBtn.addEventListener('click', async () => {
    const text = textarea.value.trim();
    const words = countWords(text);
    if (!text || words > 1000) return;

    submitBtn.disabled = true;
    clearStatus(); clearLog();
    document.getElementById('reveal').classList.remove('active');
    setExamplesVisible(false);
    revealFaces.length = 0;
    clearGhosts();
    phaseIdx = -1;
    phasesEl.classList.add('active');
    setPhase('orient');
    setStatus('<span class="spinner"></span>Summoning the lives that echo yours. This can take a few minutes…', 'loading');
    appendLog('Starting…');
    beat();
    startManifestations();

    try {
        const res = await fetch(`/api/submit-stream?_=${Date.now()}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reflection: text, judge: judgeSelect ? judgeSelect.value : '' }),
        });
        if (!res.ok || !res.body) {
            if (res.status === 401) {
                window.location.href = '/login';
                return;
            }
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || `HTTP ${res.status}`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const chunks = buffer.split('\n\n');
            buffer = chunks.pop() || '';

            for (const chunk of chunks) {
                const dataLine = chunk.split('\n').find(l => l.startsWith('data:'));
                if (!dataLine) continue;
                const payload = dataLine.slice(5).trim();
                if (!payload) continue;
                let event;
                try { event = JSON.parse(payload); } catch { continue; }

                if (event.type === 'progress') {
                    const names = event.names || [];
                    // Names-only payloads (empty text) summon ghosts without logging.
                    if (event.text) {
                        updateNoiseState(event.text, names);
                        appendLog(event.text, names);
                        const ph = phaseFromText(event.text);
                        if (ph) setPhase(ph);
                    }
                    names.forEach(summon);
                    beat();
                    aura.surge(0.4);
                } else if (event.type === 'mood') {
                    applyMood(event.mood, event.palette);
                    appendLog(`The mood turns ${event.mood}.`);
                } else if (event.type === 'image_queries') {
                    setRuntimeImageQueries(event.queries);
                    appendLog('The visions shift.');
                } else if (event.type === 'done') {
                    setPhase('write');
                    document.querySelectorAll('.phase').forEach(el => el.classList.add('done'));
                    if (event.mood) applyMood(event.mood, event.palette);
                    const fullReportUrl = new URL(event.report_url, window.location.origin).href;
                    appendLog('The report is ready.');
                    beat(); aura.surge(2.0);
                    stopManifestations();
                    showReveal(fullReportUrl);
                    setExamplesVisible(true);
                } else if (event.type === 'error') {
                    phasesEl.classList.remove('active');
                    stopManifestations();
                    setExamplesVisible(true);
                    setStatus(`✗ ${event.text || 'Something went wrong.'}`, 'error');
                }
            }
        }
    } catch (err) {
        phasesEl.classList.remove('active');
        stopManifestations();
        setExamplesVisible(true);
        setStatus(`✗ Network error: ${err.message}`, 'error');
    } finally {
        submitBtn.disabled = false;
    }
});

function showReveal(url) {
    const reveal = document.getElementById('reveal');
    const facesEl = document.getElementById('reveal-faces');
    const link = document.getElementById('reveal-link');
    facesEl.innerHTML = '';
    revealFaces.slice(0, 5).forEach(f => {
        const img = document.createElement('img');
        img.className = 'face'; img.src = f.src; img.alt = f.name; img.title = f.name;
        facesEl.appendChild(img);
    });
    link.href = url;
    reveal.classList.add('active');
    setStatus('✓ Your destiny report is ready.', 'success');

    const popup = window.open(url, '_blank');
    if (!popup || popup.closed || typeof popup.closed === 'undefined') {
        appendLog('Pop-up blocked — use the link below to open your report.');
    }
}

startExampleBubbles();
