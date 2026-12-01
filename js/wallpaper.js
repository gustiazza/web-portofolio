/* Wallpaper animasi: bintang, kota piksel, dan lantai grid neon. */
(() => {
    const canvas = document.getElementById("wallpaper");
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let W,
        H,
        horizon,
        stars,
        buildings,
        last = 0;

    // acak dengan seed tetap agar kota tidak berubah tiap dimuat
    let seed;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    function resize() {
        W = canvas.width = innerWidth;
        H = canvas.height = innerHeight;
        horizon = Math.round(H * 0.66);
        seed = 2000;
        stars = Array.from({
            length: Math.round(W * H / 9000)
        }, () => ({
            x: rnd() * W,
            y: rnd() * horizon * 0.9,
            s: rnd() < 0.15
                ? 3
                : 2,
            p: rnd() * 6
        }));
        buildings = [];
        for (let x = 0; x < W;) {
            const w = 28 + Math.floor(rnd() * 5) * 10;
            const h = 30 + Math.floor(rnd() * Math.max(1, H * 0.2 / 12)) * 12;
            const lights = [];
            for (let ly = 8; ly < h - 8; ly += 12) 
                for (let lx = 6; lx < w - 8; lx += 10) 
                    if (rnd() < 0.22) 
                        lights.push([
                            lx, ly, rnd() < 0.7
                                ? "#35E0FF"
                                : "#B6FF3B"
                        ]);
        buildings.push({x, w, h, lights});
            x += w + 4;
        }
        draw(last);
    }

    function draw(t) {
        const sky = ctx.createLinearGradient(0, 0, 0, horizon);
        sky.addColorStop(0, "#070B18");
        sky.addColorStop(1, "#14265C");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, horizon);

        ctx.fillStyle = "#C0C7D1";
        stars.forEach(s => {
            ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(t / 900 + s.p));
            ctx.fillRect(s.x, s.y, s.s, s.s);
        });
        ctx.globalAlpha = 1;

        buildings.forEach(b => {
            ctx.fillStyle = "#080E22";
            ctx.fillRect(b.x, horizon - b.h, b.w, b.h);
            ctx.globalAlpha = 0.6;
            b
                .lights
                .forEach(([x, y, c]) => {
                    ctx.fillStyle = c;
                    ctx.fillRect(b.x + x, horizon - b.h + y, 4, 5);
                });
            ctx.globalAlpha = 1;
        });

        ctx.fillStyle = "#060917";
        ctx.fillRect(0, horizon, W, H - horizon);
        ctx.strokeStyle = "rgba(53,224,255,.38)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = -14; i <= 14; i++) {
            ctx.moveTo(W / 2 + i * 24, horizon);
            ctx.lineTo(W / 2 + i * W / 7, H);
        }
        const move = (t / 1400) % 1;
        for (let i = 0; i < 10; i++) {
            const y = horizon + (H - horizon) * ((i + move) / 10) ** 2;
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
        }
        ctx.stroke();
        ctx.fillStyle = "#35E0FF";
        ctx.fillRect(0, horizon - 1, W, 2);
    }

    function loop(t) {
        // sekitar 30 fps; berhenti menggambar saat mode sederhana
        if (t - last > 33 && !still.matches && canvas.offsetParent !== null) {
            last = t;
            draw(t);
        }
        requestAnimationFrame(loop);
    }

    addEventListener("resize", resize);
    resize();
    requestAnimationFrame(loop);
})();
