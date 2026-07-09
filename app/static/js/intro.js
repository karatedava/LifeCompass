/* =========================================================
   Intro page: judge cards, subtle cathedral aura, navigation.
========================================================= */

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Minimal canvas aura for the intro page ---------- */
const canvas = document.getElementById('aura');
const ctx = canvas && canvas.getContext('2d');

(function auraLoop() {
    if (!canvas || !ctx || prefersReduced) return;
    let W, H, dpr;
    let orbs = [];
    let t = 0;

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth * dpr;
        H = innerHeight * dpr;
        canvas.width = W;
        canvas.height = H;
        canvas.style.width = innerWidth + 'px';
        canvas.style.height = innerHeight + 'px';
        orbs = [];
        const count = Math.min(14, Math.floor((W * H) / 120000));
        for (let i = 0; i < count; i++) {
            orbs.push({
                x: Math.random(), y: Math.random(),
                vx: (Math.random() - 0.5) * 0.00025,
                vy: (Math.random() - 0.5) * 0.00025,
                phase: Math.random() * Math.PI * 2,
                size: 0.12 + Math.random() * 0.22,
            });
        }
    }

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

    function frame(now) {
        const dt = Math.min(50, now - (frame.last || now));
        frame.last = now;
        t += dt * 0.0004;
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        for (const o of orbs) {
            o.phase += dt * 0.0006;
            o.x += o.vx * dt + Math.sin(o.phase * 1.2) * 0.0001;
            o.y += o.vy * dt + Math.cos(o.phase) * 0.0001;
            if (o.x < -0.2) o.x = 1.2; if (o.x > 1.2) o.x = -0.2;
            if (o.y < -0.2) o.y = 1.2; if (o.y > 1.2) o.y = -0.2;
            const cx = (o.x + (mx - 0.5) * 0.04) * W;
            const cy = (o.y + (my - 0.5) * 0.04) * H;
            const rr = o.size * Math.min(W, H);
            const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
            grad.addColorStop(0, 'rgba(212,167,106,0.055)');
            grad.addColorStop(0.55, 'rgba(212,167,106,0.018)');
            grad.addColorStop(1, 'rgba(212,167,106,0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
        requestAnimationFrame(frame);
    }

    resize();
    addEventListener('resize', resize);
    requestAnimationFrame(frame);
})();

/* ---------- Fetch and render judges ---------- */
async function loadJudges() {
    const grid = document.getElementById('judges-grid');
    if (!grid) return;
    try {
        const res = await fetch('/api/judges-details');
        if (res.status === 401) {
            window.location.href = '/login';
            return;
        }
        const data = await res.json().catch(() => ({ judges: [] }));
        const judges = Array.isArray(data.judges) ? data.judges : [];
        grid.innerHTML = '';
        for (const judge of judges) {
            const card = document.createElement('article');
            card.className = 'judge-card';
            card.innerHTML = `
                <div class="judge-portrait">
                    <img src="${escapeHtml(judge.portrait_url)}" alt="Portrait of ${escapeHtml(judge.name)}" loading="lazy">
                    <div class="judge-halo"></div>
                </div>
                <h3 class="judge-name">${escapeHtml(judge.name)}</h3>
                <p class="judge-role">Provides judgement + a symbolic story</p>
                <p class="judge-desc">${escapeHtml(judge.description)}</p>
                <a class="judge-choose" href="/reflect?judge=${encodeURIComponent(judge.id)}">Stand before ${escapeHtml(judge.name.split(' ')[0])}</a>
            `;
            grid.appendChild(card);
        }
    } catch (err) {
        grid.innerHTML = '<p class="judge-error">The tribunal is silent. Refresh to summon the judges.</p>';
    }
}

function escapeHtml(text) {
    const d = document.createElement('div');
    d.textContent = text;
    return d.innerHTML;
}

/* ---------- Respect a pre-selected judge on /reflect ---------- */
function forwardSelectedJudge() {
    const params = new URLSearchParams(window.location.search);
    const judge = params.get('judge');
    if (judge) {
        // Store so the reflection page can pick it up on load.
        try { sessionStorage.setItem('lifecompass_selected_judge', judge); } catch {}
    }
}

forwardSelectedJudge();
loadJudges();
