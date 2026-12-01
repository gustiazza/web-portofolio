/* Suara klik dan pemutar musik 8-bit. Semua nada dibuat langsung oleh browser (Web Audio). */
(() => {
  const TRACKS = [
    { judul: "Boot Sequence", tempo: 150, nada: [57, 0, 64, 60, 69, 0, 64, 0, 55, 0, 62, 59, 67, 0, 62, 0] },
    { judul: "Neon Drive", tempo: 180, nada: [52, 55, 59, 64, 59, 55, 52, 0, 50, 53, 57, 62, 57, 53, 50, 0] },
    { judul: "Night Terminal", tempo: 110, nada: [60, 0, 0, 63, 67, 0, 65, 0, 58, 0, 0, 62, 65, 0, 63, 0] }
  ];
  let ctx, bus, timer = null, track = 0, step = 0, nextTime = 0, volume = 0.5, sfx = true;
  try { sfx = localStorage.getItem("sfx") !== "off"; } catch {}

  function context() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    ctx = ctx || new Ctx();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(midi, start, length, type, level, out) {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    gain.gain.setValueAtTime(level, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    osc.connect(gain).connect(out);
    osc.start(start);
    osc.stop(start + length);
  }

  function schedule() {
    const t = TRACKS[track], dur = 60 / t.tempo / 2;
    nextTime = Math.max(nextTime, ctx.currentTime);
    // jadwalkan lebih jauh saat tab disembunyikan agar musik tidak putus
    const ahead = document.hidden ? 1.5 : 0.15;
    while (nextTime < ctx.currentTime + ahead) {
      const n = t.nada[step % t.nada.length];
      if (n) tone(n + 12, nextTime, dur * 0.9, "square", 0.12, bus);
      if (step % 4 === 0) tone(t.nada[(step - step % 8) % t.nada.length] - 12, nextTime, dur * 3, "triangle", 0.3, bus);
      step++;
      nextTime += dur;
    }
  }
  function play() {
    if (!context()) return;
    bus = ctx.createGain();
    bus.gain.value = volume;
    bus.connect(ctx.destination);
    step = 0; nextTime = ctx.currentTime + 0.05;
    timer = setInterval(schedule, 40);
    refresh();
  }
  function stop() {
    clearInterval(timer); timer = null;
    if (bus) bus.disconnect();
    refresh();
  }
  function change(delta) {
    const playing = timer !== null;
    if (playing) stop();
    track = (track + delta + TRACKS.length) % TRACKS.length;
    if (playing) play(); else refresh();
  }

  // samakan tampilan semua pemutar (widget dan jendela) serta tombol suara
  function refresh() {
    const playing = timer !== null;
    document.querySelectorAll(".player").forEach(p => {
      p.classList.toggle("playing", playing);
      p.querySelector(".track").textContent = `${track + 1}/${TRACKS.length} ${TRACKS[track].judul}`;
      const btn = p.querySelector('[data-music="toggle"]');
      btn.textContent = playing ? "Jeda" : "Putar";
      p.querySelector("[data-volume]").value = volume * 100;
    });
    const mute = document.getElementById("sfx");
    mute.textContent = sfx ? "Klik: ON" : "Klik: OFF";
    mute.setAttribute("aria-pressed", sfx);
  }
  function clickSound() {
    if (!sfx || !context()) return;
    tone(84, ctx.currentTime, 0.05, "square", 0.08, ctx.destination);
  }

  // fase capture: tetap terdengar walau tombolnya langsung dihapus dari halaman
  document.addEventListener("click", e => {
    const el = e.target.closest("button, a");
    if (!el) return;
    if (el.id === "sfx") {
      sfx = !sfx;
      try { localStorage.setItem("sfx", sfx ? "on" : "off"); } catch {}
      refresh();
    }
    clickSound();
    const action = el.dataset.music;
    if (action === "toggle") timer === null ? play() : stop();
    if (action === "next") change(1);
    if (action === "prev") change(-1);
  }, true);
  document.addEventListener("input", e => {
    if (!e.target.matches("[data-volume]")) return;
    volume = e.target.value / 100;
    if (bus) bus.gain.value = volume;
    refresh();
  });

  window.refreshAudio = refresh;
})();
