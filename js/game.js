/* Mini game "Snake". Kembalikan fungsi stop() agar bisa dimatikan saat jendela ditutup. */
function startSnake(root) {
  const N = 16, S = 20;
  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const scoreEl = root.querySelector(".score");
  const startBtn = root.querySelector("[data-start]");
  const DIR = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right" };
  let snake, dir, next, food, score, timer = null;

  function placeFood() {
    const free = [];
    for (let x = 0; x < N; x++)
      for (let y = 0; y < N; y++)
        if (!snake.some(p => p[0] === x && p[1] === y)) free.push([x, y]);
    return free[Math.floor(Math.random() * free.length)];
  }
  function draw() {
    ctx.clearRect(0, 0, N * S, N * S);
    if (food) { ctx.fillStyle = "#35E0FF"; ctx.fillRect(food[0] * S + 3, food[1] * S + 3, S - 6, S - 6); }
    ctx.fillStyle = "#B6FF3B";
    snake.forEach(p => ctx.fillRect(p[0] * S + 1, p[1] * S + 1, S - 2, S - 2));
  }
  function reset() {
    snake = [[7, 8], [6, 8], [5, 8]]; dir = next = "right"; score = 0; food = placeFood();
    scoreEl.textContent = "Skor: 0"; draw();
  }
  function stop() { clearInterval(timer); timer = null; startBtn.textContent = "Mulai"; }
  function end(msg) { stop(); scoreEl.textContent = msg + " Skor: " + score; startBtn.textContent = "Main lagi"; }
  function tick() {
    if (!root.offsetParent) return; // jeda saat jendela disembunyikan
    dir = next;
    const head = [snake[0][0] + DIR[dir][0], snake[0][1] + DIR[dir][1]];
    const eat = food && head[0] === food[0] && head[1] === food[1];
    const body = eat ? snake : snake.slice(0, -1);
    const hit = head.some(v => v < 0 || v >= N) || body.some(p => p[0] === head[0] && p[1] === head[1]);
    if (hit) return end("Game over.");
    snake = [head, ...body];
    if (eat) { score++; scoreEl.textContent = "Skor: " + score; food = placeFood(); }
    draw();
    if (!food) end("Menang!");
  }
  function turn(d) {
    const opposite = DIR[d][0] + DIR[dir][0] === 0 && DIR[d][1] + DIR[dir][1] === 0;
    if (!opposite) next = d;
  }
  function start() {
    if (timer) return;
    reset(); startBtn.textContent = "Berjalan";
    timer = setInterval(tick, 140);
  }

  startBtn.addEventListener("click", start);
  root.querySelectorAll("[data-d]").forEach(b => b.addEventListener("click", () => turn(b.dataset.d)));
  root.addEventListener("keydown", e => {
    const d = KEYS[e.key];
    if (d) { e.preventDefault(); turn(d); }
  });
  reset();
  return stop;
}
