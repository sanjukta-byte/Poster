// poster.js - Adds interactivity to the event poster

document.addEventListener('DOMContentLoaded', function () {
  // Animate logo on load
  const logo = document.querySelector('.logo-placeholder');
  if (logo) {
    logo.classList.add('logo-animate');
    setTimeout(() => logo.classList.remove('logo-animate'), 1200);
  }

  // CTA button pulse effect
  const cta = document.querySelector('.cta-button');
  if (cta) {
    cta.addEventListener('mouseenter', () => cta.classList.add('cta-pulse'));
    cta.addEventListener('mouseleave', () => cta.classList.remove('cta-pulse'));
    cta.addEventListener('click', (e) => {
      e.preventDefault();
      cta.textContent = 'Registered!';
      cta.classList.add('cta-success');
      setTimeout(() => {
        cta.textContent = 'Register Now';
        cta.classList.remove('cta-success');
      }, 1800);
    });
  }

  // Social icon bounce
  document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('mouseenter', () => icon.classList.add('icon-bounce'));
    icon.addEventListener('mouseleave', () => icon.classList.remove('icon-bounce'));
  });
});
