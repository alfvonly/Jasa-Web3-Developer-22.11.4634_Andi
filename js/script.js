// Hamburger menu
const hamburger = document.getElementById('navbarHamburger');
const navLinks = document.getElementById('navbarLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
hamburger.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') navLinks.classList.toggle('active');
});
// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
// Close nav on link click (mobile)
document.querySelectorAll('.navbar-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) navLinks.classList.remove('active');
  });
});
// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
};
const observer = new IntersectionObserver(revealOnScroll, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));
