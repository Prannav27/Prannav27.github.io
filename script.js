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

const binaryField = document.querySelector(".binary-field");
if (binaryField) {
  const patterns = [
    "10110\n00101\n11010\n01100\n10011",
    "01001\n11100\n00110\n10010\n01111",
    "11000\n10111\n01010\n11101\n00100",
    "01101\n10011\n11100\n01001\n10110"
  ];

  for (let i = 0; i < 14; i++) {
    const column = document.createElement("div");
    column.className = `binary-column${i % 5 === 0 ? " accent" : ""}`;
    column.textContent = patterns[i % patterns.length].repeat(3);
    column.style.left = `${4 + i * 7}%`;
    column.style.animationDuration = `${7 + (i % 5)}s`;
    column.style.animationDelay = `${-(i % 7)}s`;
    binaryField.appendChild(column);
  }
}
