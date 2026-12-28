document.getElementById("year").textContent = new Date().getFullYear();

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
  observer.observe(element);
});

const canvas = document.getElementById("binary-rain");
if (canvas) {
  const context = canvas.getContext("2d");
  const fontSize = 13;
  let columns = [];
  let drops = [];

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const scale = window.devicePixelRatio || 1;
    canvas.width = rect.width * scale;
    canvas.height = rect.height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    columns = Math.ceil(rect.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.random() * (rect.height / fontSize));
  };

  const draw = () => {
    const rect = canvas.getBoundingClientRect();
    context.fillStyle = "rgba(17, 16, 14, 0.12)";
    context.fillRect(0, 0, rect.width, rect.height);
    context.font = `${fontSize}px DM Mono, monospace`;

    for (let i = 0; i < drops.length; i++) {
      const binary = Math.random() > 0.5 ? "1" : "0";
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      context.fillStyle = i % 7 === 0 ? "#d6ff3f" : "rgba(214, 255, 63, 0.55)";
      context.shadowColor = "rgba(214, 255, 63, 0.45)";
      context.shadowBlur = i % 7 === 0 ? 7 : 2;
      context.fillText(binary, x, y);
      context.shadowBlur = 0;

      if (y > rect.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  };

  resize();
  window.addEventListener("resize", resize);
  setInterval(draw, 55);
}
