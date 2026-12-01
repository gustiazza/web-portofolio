const $ = (s, el = document) => el.querySelector(s);
const esc = v => String(v).replace(
    /[&<>"']/g,
    c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c])
);
const safeUrl = u => (
    /^https?:\/\//i.test(u)
        ? esc(u)
        : ""
);

/* Ikon piksel buatan sendiri: # = warna utama, o = warna aksen */
const PIX = {
    folder: [
        "............",
        ".####.......",
        ".#####......",
        ".##########.",
        ".#oooooooo#.",
        ".#oooooooo#.",
        ".#oooooooo#.",
        ".#oooooooo#.",
        ".##########.",
        "............"
    ],
    file: [
        "..######....",
        "..#oooo##...",
        "..#oooo#o#..",
        "..#o##o###..",
        "..#oooooo#..",
        "..#o####o#..",
        "..#oooooo#..",
        "..#o####o#..",
        "..#oooooo#..",
        "..########.."
    ],
    mail: [
        "............",
        "............",
        "############",
        "##oooooooo##",
        "#o#oooooo#o#",
        "#oo##oo##oo#",
        "#oooo##oooo#",
        "#oooooooooo#",
        "############",
        "............"
    ],
    term: [
        "############",
        "#oooooooooo#",
        "#o#oooooooo#",
        "#oo#ooooooo#",
        "#o#oooooooo#",
        "#oooo####oo#",
        "#oooooooooo#",
        "############",
        "............",
        "............"
    ],
    note: [
        "....########",
        "....########",
        "....#......#",
        "....#......#",
        "....#......#",
        "....#......#",
        "..###....###",
        ".####...####",
        ".####...####",
        "..##.....##."
    ],
    chart: [
        "############",
        "#oooooooooo#",
        "#ooooooo##o#",
        "#ooooooo##o#",
        "#oooo##o##o#",
        "#oooo##o##o#",
        "#o##o##o##o#",
        "#o##o##o##o#",
        "#oooooooooo#",
        "############"
    ],
    game: [
        "............",
        "............",
        "..########..",
        ".##########.",
        "##o#####o###",
        "#ooo###o#o##",
        "##o#####o###",
        "############",
        "###......###",
        "............"
    ]
};
function icon(name, main = "#C0C7D1", alt = "#2457E6") {
    const rects = PIX[name]
        .map((row, y) => [...row].map(
            (c, x) => c === "."
                ? ""
                : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c === "#"
                    ? main
                    : alt}"/>`
        ).join(""))
        .join("");
    return `<svg viewBox="0 -1 12 12" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

/* ---------- Isi halaman ---------- */
const cvButton = () => DATA.cv
    ? `<a class="btn" href="${esc(DATA.cv)}" download>Unduh CV</a>`
    : "";
const link = (url, label) => safeUrl(url)
    ? `<a class="btn" href="${safeUrl(url)}" target="_blank" rel="noopener">${label}</a>`
    : "";

/* ---------- Folder sertifikat ---------- */
const certList = () => `
  <p class="path">C:\\Sertifikat\\ (${DATA
    .sertifikat
    .length} file)</p>
  <div class="files">${DATA
    .sertifikat
    .map(
        (c, i) => `<button class="file" data-cert="${i}">${icon("file", "#C0C7D1", "#35E0FF")}<span>${esc(c.judul)}</span></button>`
    )
    .join("") || "<p>Folder masih kosong.</p>"}</div>`;
const certDetail = c => `
  <button class="btn" data-cert-back>← Kembali ke folder</button>
  ${c.gambar
    ? `<img class="sheet" src="${esc(c.gambar)}" alt="${esc(c.judul)}">`
    : `<div class="sheet"><b>PRATINJAU CONTOH</b><span>Gambar sertifikat belum ditambahkan</span></div>`}
  <h3>${esc(
        c.judul
    )}</h3>
  <p class="muted">${esc(c.penerbit)} · ${esc(c.tahun)}</p>
  <div class="actions">${link(
        c.link,
        "Verifikasi"
    )}</div>`;

/* ---------- System monitor dan pemutar musik ---------- */
const monitorView = () => `
  ${DATA
    .skill
    .map(
        s => `<div class="skill"><div><span>${esc(s.nama)}</span><span>${ + s.level}%</span></div>
    <div class="meter" aria-hidden="true"><i style="width:${ +
        s.level}%"></i></div></div>`
    )
    .join("")}
  <svg class="graph" viewBox="0 0 200 36" preserveAspectRatio="none" aria-hidden="true"><polyline></polyline></svg>`;
const playerView = () => `
  <div class="player">
    <p class="track" aria-live="polite"></p>
    <div class="eq" aria-hidden="true">${ "<i></i>".repeat(
    14
)}</div>
    <div class="row">
      <button class="btn" data-music="prev" aria-label="Lagu sebelumnya">«</button>
      <button class="btn" data-music="toggle">Putar</button>
      <button class="btn" data-music="next" aria-label="Lagu berikutnya">»</button>
    </div>
    <input type="range" min="0" max="100" data-volume aria-label="Volume musik">
  </div>`;

const html = {
    home: () => `
    <p class="prompt">&gt; system ready_</p>
    <h1 class="title">${esc(
        DATA.sapaan
    )}</h1>
    <p class="muted">${esc(DATA.peran)}</p>
    <div class="actions">
      <button class="btn primary" data-open="proyek">Lihat proyek</button>
      <button class="btn" data-open="kontak">Hubungi saya</button>
      ${cvButton()}
    </div>`,
    about: () => `
    <p>${esc(DATA.bio)}</p>
    <p class="muted">Lokasi: ${esc(
        DATA.lokasi
    )}</p>
    <h3>Skill</h3>
    ${DATA
        .skill
        .map(
            s => `<div class="skill"><div><span>${esc(s.nama)}</span><span>${ + s.level}%</span></div>
      <div class="meter" aria-hidden="true"><i style="width:${ +
            s.level}%"></i></div></div>`
        )
        .join("")}`,
    proyek: () => `<div class="grid">${DATA
        .proyek
        .map(p => {
            const links = link(p.demo, "Demo") + link(p.repo, "Kode");
            return `<article class="card">
      ${p.gambar
                ? `<img class="shot" src="${esc(p.gambar)}" alt="Tampilan ${esc(p.judul)}" loading="lazy">`
                : `<div class="shot" aria-hidden="true">${esc(
                    p.judul.split(" ").map(w => w[0]).join("")
                )}.EXE</div>`}
      <div class="info"><h3>${esc(p.judul)}</h3><p>${esc(
                    p.deskripsi
                )}</p>
      <ul class="tags">${p
                    .teknologi
                    .map(t => `<li>${esc(t)}</li>`)
                    .join("")}</ul>
      <div class="actions">${links || '<span class="muted">Link belum tersedia</span>'}</div></div></article>`;}).join("")}</div>`,
            kontak: () => `
    <p>Email: <a href="mailto:${esc(DATA.kontak.email)}">${esc(
                DATA.kontak.email
            )}</a></p>
        <div class="actions">${link(DATA.kontak.github, "GitHub")}${link(
                DATA.kontak.linkedin,
                "LinkedIn"
            )}${link(DATA.kontak.instagram, "Instagram")}</div>
    <form data-mail>
      <label>Nama<input name="nama" required autocomplete="name"></label>
      <label>Pesan<textarea name="pesan" rows="4" required></textarea></label>
      <div><button class="btn primary">Tulis email</button></div>
      <p class="muted">Tombol ini membuka aplikasi email di perangkatmu.</p>
    </form>`,
            sertifikat: () => `<div class="certs">${certList()}</div>`,
            monitor: () => `<div class="sysmon">${monitorView()}</div>`,
            musik: () => playerView(),
            terminal: () => `
    <div class="term"><div class="term-out" aria-live="polite"></div>
    <form><span aria-hidden="true">&gt;</span><input aria-label="Ketik perintah" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div>`,
            game: () => `
    <div class="game" tabindex="0">
      <p class="score" aria-live="polite"></p>
      <canvas width="320" height="320" aria-label="Area permainan Snake"></canvas>
      <div class="actions" style="justify-content:center"><button class="btn primary" data-start>Mulai</button></div>
      <div class="pad">
        <button data-d="up" aria-label="Atas">▲</button><button data-d="left" aria-label="Kiri">◀</button>
        <button data-d="down" aria-label="Bawah">▼</button><button data-d="right" aria-label="Kanan">▶</button>
      </div>
      <p class="muted">Tombol panah atau WASD.</p>
    </div>`
        };

        const APPS = {
            home: {
                title: DATA
                    .nama
                    .toUpperCase() + ".EXE"
            },
            proyek: {
                title: "Proyek",
                label: "Proyek",
                icon: () => icon("folder", "#35E0FF")
            },
            about: {
                title: "About.txt",
                label: "About.txt",
                icon: () => icon("file", "#C0C7D1", "#fff")
            },
            sertifikat: {
                title: "Sertifikat",
                label: "Sertifikat",
                icon: () => icon("folder", "#C0C7D1", "#35E0FF")
            },
            kontak: {
                title: "Kontak",
                label: "Kontak",
                icon: () => icon("mail")
            },
            terminal: {
                title: "Terminal",
                label: "Terminal",
                icon: () => icon("term", "#C0C7D1", "#05070F")
            },
            musik: {
                title: "Musik",
                label: "Musik",
                mobile: true,
                icon: () => icon("note", "#35E0FF")
            },
            monitor: {
                title: "System monitor",
                label: "Monitor",
                mobile: true,
                icon: () => icon("chart", "#C0C7D1", "#05070F")
            },
            game: {
                title: "Snake",
                label: "Game",
                icon: () => icon("game", "#B6FF3B", "#0B1020")
            }
        };

        /* ---------- Manajemen jendela ---------- */
        const open = new Map();
        let z = 10;
        const layer = $("#windows"), tasks = $("#tasks"), menu = $("#start-menu");

        function focusWin(id) {
            const w = open.get(id);
            w.el.hidden = false;
            w.el.style.zIndex = ++z;
            open.forEach((o, key) => {
                o
                    .el
                    .classList
                    .toggle("active", key === id);
                o
                    .task
                    .setAttribute("aria-pressed", key === id);
            });
        }
        function topWindow() {
            return [...open]
                .filter(([, o]) => !o.el.hidden)
                .sort((a, b) => b[1].el.style.zIndex - a[1].el.style.zIndex)[0];
        }
        function refocus() {
            const t = topWindow();
            if (t) 
                focusWin(t[0]);
            else 
                open.forEach(o => o.task.setAttribute("aria-pressed", false));
            }
        function closeWin(id) {
            const w = open.get(id);
            if (w.stop) 
                w.stop();
            w
                .el
                .remove();
            w
                .task
                .remove();
            open.delete(id);
            refocus();
        }
        function minimize(id) {
            open
                .get(id)
                .el
                .hidden = true;
            refocus();
        }

        function openApp(id) {
            toggleMenu(false);
            if (open.has(id)) 
                return focusWin(id);
            const el = document.createElement("section");
            el.className = "window";
            el.dataset.app = id;
            el.setAttribute("aria-label", APPS[id].title);
            el.innerHTML = `<header class="titlebar"><h2>${esc(APPS[id].title)}</h2><div class="controls">
    <button data-min aria-label="Kecilkan">_</button><button data-close aria-label="Tutup">×</button></div></header>
    <div class="content">${html[id]()}</div>`;
            layer.append(el);

            const task = document.createElement("button");
            task.textContent = APPS[id].title;
            task.onclick = () => (
                el.classList.contains("active") && !el.hidden
                    ? minimize(id)
                    : focusWin(id)
            );
            tasks.append(task);

            const entry = {
                el,
                task
            };
            open.set(id, entry);

            const offset = (open.size - 1) * 26;
            // tengahkan jendela di antara ikon dan widget
            const side = $("#widgets");
            const lastIcon = [...$("#icons").children]
                .filter(i => i.offsetParent)
                .pop();
            const start = lastIcon && innerWidth > 640
                ? lastIcon.offsetLeft + lastIcon.offsetWidth + 20
                : 0;
            const end = side.offsetParent
                ? side.offsetLeft
                : innerWidth;
            const x = Math.max(start, (start + end - el.offsetWidth) / 2) + offset;
            const y = id === "home"
                ? (innerHeight - el.offsetHeight) / 3
                : 24 + offset;
            el.style.left = Math.max(0, Math.min(x, innerWidth - el.offsetWidth - 8)) +
                    "px";
            el.style.top = Math.max(0, Math.min(y, innerHeight - el.offsetHeight - 54)) + "px";

            el.addEventListener("pointerdown", () => focusWin(id));
            $("[data-close]", el).onclick = e => {
                e.stopPropagation();
                closeWin(id);
            };
            $("[data-min]", el).onclick = e => {
                e.stopPropagation();
                minimize(id);
            };
            drag(el, $(".titlebar", el));
            focusWin(id);
            refreshAudio();
            if (id === "monitor") 
                drawGraph();
            if (id === "game") {
                entry.stop = startSnake($(".game", el));
                $(".game", el).focus();
            } else if (id === "terminal") 
                startTerminal($(".term", el), openApp);
            else {
                el.tabIndex = -1;
                el.focus({preventScroll: true});
            }
        }

        function drag(el, handle) {
            handle.addEventListener("pointerdown", e => {
                if (e.target.closest("button") || innerWidth <= 640) 
                    return;
                const dx = e.clientX - el.offsetLeft,
                    dy = e.clientY - el.offsetTop;
                handle.setPointerCapture(e.pointerId);
                handle.onpointermove = m => {
                    el.style.left = Math.max(
                        80 - el.offsetWidth,
                        Math.min(m.clientX - dx, innerWidth - 80)
                    ) + "px";
                    el.style.top = Math.max(0, Math.min(m.clientY - dy, innerHeight - 90)) + "px";
                };
                handle.onpointerup = handle.onpointercancel = () => (
                    handle.onpointermove = null
                );
            });
        }

        /* ---------- Desktop, menu Start, jam ---------- */
        const shortcuts = Object.entries(APPS).filter(([, a]) => a.icon);
        $("#icons").innerHTML = shortcuts.map(
            ([id, a]) => `<button class="icon${a.mobile
                ? " mobile-only"
                : ""}" data-open="${id}">${a.icon()}<span>${a.label}</span></button>`
        ).join("");
        menu.innerHTML = shortcuts.map(
            ([id, a]) => `<button class="${a.mobile
                ? "mobile-only"
                : ""}" data-open="${id}">${a.icon()}<span>${a.label}</span></button>`
        ).join("");

        function toggleMenu(show = menu.hidden) {
            menu.hidden = !show;
            $("#start").setAttribute("aria-expanded", show);
        }
        $("#start").onclick = () => toggleMenu();

        function clock() {
            $("#clock").textContent = new Date().toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit"
            });
        }
        clock();
        setInterval(clock, 10000);

        /* ---------- Widget desktop ---------- */
        const AVATAR = [
            "....####....",
            "...######...",
            "..########..",
            "..#oooooo#..",
            "..o#oooo#o..",
            "..oooooooo..",
            "...oo##oo...",
            "....oooo....",
            "..########..",
            ".##########."
        ];
        PIX.avatar = AVATAR;
        $("#widgets").innerHTML = `
  <section class="widget">
    <h2>Profil</h2>
    <div class="profile">
      <div class="avatar">${icon(
            "avatar",
            "#35E0FF",
            "#C0C7D1"
        )}</div>
      <div><b>${esc(DATA.nama)}</b><br><span class="muted">${esc(
            DATA.lokasi
        )}</span></div>
    </div>
    <p class="status">${esc(DATA.status)}</p>
    <div class="actions">${cvButton()}<button class="btn" data-open="terminal">Terminal</button></div>
  </section>
  <section class="widget monitor">
    <h2>System monitor</h2>
    ${monitorView()}
  </section>
  <section class="widget">
    <h2>Pemutar musik</h2>
    ${playerView()}
  </section>`;
        refreshAudio();

        // grafik aktivitas (hiasan)
        const points = Array.from({
            length: 21
        }, () => 18);
        function graph() {
            points.shift();
            points.push(6 + Math.round(Math.random() * 24));
            drawGraph();
        }
        function drawGraph() {
            document
                .querySelectorAll(".graph polyline")
                .forEach(
                    l => l.setAttribute("points", points.map((v, i) => `${i * 10},${v}`).join(" "))
                );
        }
        for (let i = 0; i < 21; i++) 
            graph();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) 
            setInterval(graph, 900);
        
        /* ---------- Mode sederhana (alamat: #sederhana) ---------- */
        const simple = $("#simple");
        simple.innerHTML = `
  <button class="btn" data-desktop>← Kembali ke desktop</button>
  <section><h1 class="title">${esc(
            DATA.nama
        )}</h1><p class="muted">${esc(DATA.peran)}</p><div class="actions">${cvButton()}</div></section>
  <section><h2>Proyek</h2>${html.proyek()}</section>
  <section><h2>Tentang</h2>${html.about()}</section>
  <section><h2>Sertifikat</h2>${html.sertifikat()}</section>
  <section><h2>Kontak</h2>${html.kontak()}</section>`;

        function applyMode() {
            const on = location.hash === "#sederhana";
            simple.hidden = !on;
            $("#os").hidden = on;
            if (on) 
                endBoot();
            }
        $("#to-simple").onclick = () => (location.hash = "sederhana");
        addEventListener("hashchange", applyMode);

        document.addEventListener("click", e => {
            const t = e
                .target
                .closest("[data-open]");
            if (t) 
                openApp(t.dataset.open);
            const cert = e
                .target
                .closest("[data-cert], [data-cert-back]");
            if (cert) {
                const box = cert.closest(".certs");
                box.innerHTML = cert.dataset.cert
                    ? certDetail(DATA.sertifikat[cert.dataset.cert])
                    : certList();
                box
                    .querySelector("button")
                    .focus({preventScroll: true});
                return;
            }
            if (e.target.closest("[data-desktop]")) {
                location.hash = "";
                if (!open.size) 
                    openApp("home");
                }
            if (!e.target.closest("#start-menu, #start")) 
                toggleMenu(false);
            }
        );
        document.addEventListener("keydown", e => {
            if (e.key !== "Escape") 
                return;
            if (!menu.hidden) 
                return toggleMenu(false);
            const t = topWindow();
            if (t) 
                closeWin(t[0]);
            }
        );
        document.addEventListener("submit", e => {
            if (!e.target.matches("[data-mail]")) 
                return;
            e.preventDefault();
            const f = new FormData(e.target);
            const subject = encodeURIComponent("Pesan dari " + f.get("nama"));
            const body = encodeURIComponent(f.get("pesan"));
            location.href = `mailto:${DATA.kontak.email}?subject=${subject}&body=${body}`;
        });

        /* ---------- Layar booting ---------- */
        let booted = false, bootTimers = [];
        function endBoot() {
            if (booted) 
                return;
            booted = true;
            bootTimers.forEach(clearTimeout);
            $("#boot").remove();
            if (location.hash !== "#sederhana") 
                openApp("home");
            }
        $("#boot-skip").onclick = e => {
            e.stopPropagation();
            endBoot();
        };

        const lines = [
            `${DATA
                .nama
                .toUpperCase()}-OS v1.0`,
            "Memeriksa memori... OK",
            "Memuat proyek... OK",
            "Menyiapkan desktop..."
        ];
        lines.forEach(
            (l, i) => bootTimers.push(setTimeout(() => ($("#boot-log").textContent += l + "\n"), i * 450))
        );
        bootTimers.push(setTimeout(
            endBoot,
            matchMedia("(prefers-reduced-motion: reduce)").matches
                ? 100
                : 2200
        ));
        applyMode();
