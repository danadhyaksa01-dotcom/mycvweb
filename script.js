// Header fade-in
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  header.style.opacity = 0;
  setTimeout(() => {
    header.style.transition = "opacity 1s";
    header.style.opacity = 1;
  }, 500);
});

// Scroll-triggered animation
const animatedSections = document.querySelectorAll('.skills, .experience');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.3 });

animatedSections.forEach(section => {
  section.style.animationPlayState = 'paused';
  observer.observe(section);
});