const openCardButton = document.getElementById("openCard");
const greetingCard = document.getElementById("greetingCard");
const closeCardButton = document.getElementById("closeCard");

document.querySelectorAll(".theme-switch a").forEach((link) => {
  const theme = document.documentElement.dataset.theme;
  link.classList.toggle("active", link.dataset.color === theme);
});

document.querySelectorAll(".language-switch a").forEach((link) => {
  const theme = new URLSearchParams(window.location.search).get("theme");
  if (theme === "green") {
    const url = new URL(link.href);
    url.searchParams.set("theme", "green");
    link.href = url.toString();
  }
});

openCardButton.addEventListener("click", () => {
  burst(window.innerWidth / 2, window.innerHeight / 2, 90);
  confettiBurst(220);

  window.setTimeout(() => {
    openCardButton.classList.add("hidden");
    greetingCard.classList.add("visible");
    greetingCard.setAttribute("aria-hidden", "false");
  }, 520);
});

closeCardButton.addEventListener("click", () => {
  greetingCard.classList.remove("visible");
  greetingCard.setAttribute("aria-hidden", "true");

  window.setTimeout(() => {
    openCardButton.classList.remove("hidden");
  }, 500);
});

const canvas = document.getElementById("fireworks");
const context = canvas.getContext("2d");
let width = 0;
let height = 0;
let particles = [];

function confettiBurst(count = 180) {
  const colors = ["#dfba6a", "#f6df9a", "#ffffff", "#c8dcff", "#bd6d69", "#84b59f"];
  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: width * (0.42 + Math.random() * 0.16),
      y: height * 0.42,
      vx: (Math.random() - 0.5) * 12,
      vy: -4 - Math.random() * 9,
      life: 1,
      decay: 0.004 + Math.random() * 0.006,
      size: 3 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      confetti: true,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.18
    });
  }
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function burst(x, y, count = 50) {
  const colors = ["#f4d58d", "#dfba6a", "#ffffff", "#c8dcff"];
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.18;
    const speed = 1.2 + Math.random() * 5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.008 + Math.random() * 0.012,
      size: 1 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animate() {
  context.clearRect(0, 0, width, height);

  particles = particles.filter((particle) => particle.life > 0);
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += particle.confetti ? 0.09 : 0.025;
    particle.vx *= particle.confetti ? 0.995 : 0.992;
    particle.life -= particle.decay;

    context.globalAlpha = Math.max(particle.life, 0);
    context.fillStyle = particle.color;
    if (particle.confetti) {
      particle.rotation += particle.spin;
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.fillRect(-particle.size / 2, -particle.size / 4, particle.size, particle.size / 2);
      context.restore();
    } else {
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    }
  });
  context.globalAlpha = 1;

  requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animate();

window.setTimeout(() => {
  burst(width * 0.18, height * 0.22, 38);
  burst(width * 0.82, height * 0.28, 38);
}, 300);

window.setInterval(() => {
  if (!greetingCard.classList.contains("visible")) return;
  burst(
    40 + Math.random() * (width - 80),
    60 + Math.random() * (height * 0.48),
    24
  );
  if (Math.random() > 0.45) confettiBurst(55);
}, 2200);
