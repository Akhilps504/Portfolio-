const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector(".form-status");

navToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const message = formData.get("message").trim();

  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  formStatus.textContent = "Opening your email app...";
  window.location.href = `mailto:akhilrajappups504@gmail.com?subject=${subject}&body=${body}`;

  setTimeout(() => {
    formStatus.textContent = "If your email app did not open, update the email address in index.html.";
  }, 1200);
});

const canvas = document.querySelector("#signalCanvas");
const context = canvas.getContext("2d");
const pointer = { x: 0.5, y: 0.5 };
let particles = [];
let width = 0;
let height = 0;
let deviceRatio = Math.min(window.devicePixelRatio || 1, 2);

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  deviceRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width * deviceRatio);
  canvas.height = Math.floor(height * deviceRatio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(deviceRatio, 0, 0, deviceRatio, 0, 0);
  createParticles();
}

function createParticles() {
  const count = Math.max(34, Math.min(76, Math.floor(width / 18)));
  particles = Array.from({ length: count }, (_, index) => ({
    x: (index * 97) % width,
    y: (index * 53) % height,
    vx: Math.sin(index) * 0.32,
    vy: Math.cos(index * 1.7) * 0.32,
    size: 1.2 + (index % 3) * 0.45
  }));
}

function drawCanvas() {
  context.clearRect(0, 0, width, height);

  particles.forEach((particle, index) => {
    const pullX = (pointer.x * width - particle.x) * 0.0008;
    const pullY = (pointer.y * height - particle.y) * 0.0008;
    particle.x += particle.vx + pullX;
    particle.y += particle.vy + pullY;

    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;
    if (particle.y < -20) particle.y = height + 20;
    if (particle.y > height + 20) particle.y = -20;

    context.beginPath();
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fillStyle = index % 4 === 0 ? "rgba(216, 90, 71, 0.32)" : "rgba(15, 123, 113, 0.24)";
    context.fill();
  });

  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 128) {
        context.beginPath();
        context.moveTo(particles[i].x, particles[i].y);
        context.lineTo(particles[j].x, particles[j].y);
        context.strokeStyle = `rgba(18, 20, 23, ${0.09 * (1 - distance / 128)})`;
        context.lineWidth = 1;
        context.stroke();
      }
    }
  }

  requestAnimationFrame(drawCanvas);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", (event) => {
  pointer.x = event.clientX / window.innerWidth;
  pointer.y = event.clientY / window.innerHeight;
});

resizeCanvas();
drawCanvas();
