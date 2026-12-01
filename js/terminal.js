/* Terminal sederhana. Semua keluaran ditulis sebagai teks biasa. */
function startTerminal(root, openApp) {
    const out = root.querySelector(".term-out");
    const input = root.querySelector("input");
    const history = [];
    let pos = 0;

    const print = (text, cls = "") => {
        const line = document.createElement("div");
        line.className = cls;
        line.textContent = text;
        out.append(line);
    };
    const go = app => {
        setTimeout(() => openApp(app), 150);
        return "Membuka " + app + "...";
    };

    const commands = {
        help: () => "Perintah:\n  about     tentang saya\n  skills    daftar skill\n  projects  daf" +
                "tar proyek\n  contact   info kontak\n  cv        unduh CV\n  open X    buka: p" +
                "royek, about, sertifikat, kontak, game\n  clear     bersihkan layar",
        about: () => `${DATA.nama} - ${DATA.peran}\n${DATA.bio}`,
        skills: () => DATA
            .skill
            .map(
                s => s.nama.padEnd(14) + "#".repeat(Math.round(s.level / 10)).padEnd(10, ".") + " " +
                s.level + "%"
            )
            .join("\n"),
        projects: () => DATA
            .proyek
            .map((p, i) => `${i + 1}. ${p.judul} [${p.teknologi.join(", ")}]`)
            .join("\n") + "\nKetik 'open proyek' untuk detail.",
        contact: () => `Email    : ${DATA.kontak.email}\nGitHub   : ${DATA.kontak.github}\nLinkedIn : ${DATA.kontak.linkedin}\nInstagram: ${DATA.kontak.instagram}`,
        cv: () => {
            if (!DATA.cv) 
                return "CV belum tersedia.";
            const a = document.createElement("a");
            a.href = DATA.cv;
            a.download = "";
            a.click();
            return "Mengunduh CV...";
        },
        open: app => (
            ["proyek", "about", "sertifikat", "kontak", "game"].includes(app)
                ? go(app)
                : "Pakai: open proyek | about | sertifikat | kontak | game"
        ),
        sudo: () => "Akses ditolak. Usaha yang bagus."
    };

    root
        .querySelector("form")
        .addEventListener("submit", e => {
            e.preventDefault();
            const raw = input
                .value
                .trim();
            input.value = "";
            if (!raw) 
                return;
            history.push(raw);
            pos = history.length;
            const [name, arg] = raw
                .toLowerCase()
                .split(/\s+/);
            if (name === "clear") {
                out.textContent = "";
                return;
            }
            print("> " + raw, "cmd");
            print(
                Object.hasOwn(commands, name)
                    ? commands[name](arg)
                    : `Perintah "${name}" tidak dikenal. Ketik help.`
            );
            const box = root.closest(".content");
            box.scrollTop = box.scrollHeight;
        });
    input.addEventListener("keydown", e => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") 
            return;
        e.preventDefault();
        pos = Math.max(0, Math.min(history.length, pos + (
            e.key === "ArrowUp"
                ? -1
                : 1
        )));
        input.value = history[pos] || "";
    });
    root.addEventListener("click", () => {
        if (!getSelection().toString()) 
            input.focus();
        }
    );

    print(`${DATA.nama.toUpperCase()}-OS terminal. Ketik help untuk mulai.`, "cmd");
    input.focus();
}
