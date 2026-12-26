const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Stars
const canvas = document.createElement("canvas");
document.body.prepend(canvas);
const ctx = canvas.getContext("2d");
let stars = [];
let shoot = null;

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  stars = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5,
    p: Math.random() * 6
  }));
}

function draw(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  for (const s of stars) {
    ctx.globalAlpha = 0.6 + 0.4 * Math.sin(time / 600 + s.p);
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Shooting star
  if (!shoot && Math.random() < 0.005) {
    shoot = { x: Math.random() * canvas.width, y: 0 };
  }
  if (shoot) {
    ctx.strokeStyle = "#7df9ff";
    ctx.beginPath();
    ctx.moveTo(shoot.x, shoot.y);
    ctx.lineTo(shoot.x - 60, shoot.y - 30);
    ctx.stroke();
    shoot.x += 10;
    shoot.y += 5;
    if (shoot.y > canvas.height) shoot = null;
  }
  if (!calm) requestAnimationFrame(draw);
}

addEventListener("resize", () => { resize(); if (calm) draw(0); });
resize();
draw(0);

// Typing effect
const line = document.querySelector("header p");
const words = ["CSE Student", "Java Programmer", "Deep Learning Explorer"];
let w = 0, i = 0, step = 1;

function type() {
  i += step;
  line.textContent = words[w].slice(0, i) + "|";
  let wait = step > 0 ? 100 : 50;
  if (i === words[w].length) { step = -1; wait = 1500; }
  if (i === 0) { step = 1; w = (w + 1) % words.length; }
  setTimeout(type, wait);
}
if (!calm) type();

// Slide in on scroll
const watcher = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
}, { threshold: 0.1 });

document.querySelectorAll("section").forEach(s => {
  s.classList.add("reveal");
  watcher.observe(s);
});
// Stardust trail
addEventListener("pointermove", e => {
  if (calm) return;
  const d = document.createElement("span");
  d.className = "dust";
  d.style.left = e.clientX + "px";
  d.style.top = e.clientY + "px";
  document.body.append(d);
  setTimeout(() => d.remove(), 800);
});

// Counting score
const acc = document.querySelector("#acc");
new IntersectionObserver((entries, obs) => {
  if (!entries[0].isIntersecting) return;
  obs.disconnect();
  let n = 0;
  const timer = setInterval(() => {
    n = Math.min(n + 1.3, 97.25);
    acc.textContent = n.toFixed(2);
    if (n === 97.25) clearInterval(timer);
  }, 20);
}).observe(acc);

// Guessing game
const quiz = [
  ["I am a huge family of billions of stars.", "Galaxy"],
  ["I am a very bright galaxy centre, powered by a giant black hole.", "Quasar"],
  ["I am one glowing ball of hot gas. The Sun is one of us.", "Star"]
];
let q = 0, score = 0;
const clue = document.querySelector("#clue");
const result = document.querySelector("#result");
clue.textContent = quiz[0][0];

document.querySelectorAll("#game button").forEach(b => {
  b.onclick = () => {
    const right = b.dataset.type === quiz[q][1];
    if (right) score++;
    result.textContent = (right ? "✅ Correct!" : "❌ It was " + quiz[q][1]) + " Score: " + score;
    q = (q + 1) % quiz.length;
    clue.textContent = quiz[q][0];
  };
});