// Card hover effects
const allCards = document.querySelectorAll('.edu-card, .card, .feature-box');

allCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.03)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1) translateZ(0)';
    card.style.boxShadow = 'none';
  });
});

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 100;

  reveals.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); 
