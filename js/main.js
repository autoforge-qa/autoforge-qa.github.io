// Rok w stopce
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Dark mode =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

// Załaduj zapisany motyw
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  setTheme(next);
  localStorage.setItem('theme', next);
});

function setTheme(theme) {
  if (theme === 'dark') {
    html.setAttribute('data-theme', 'dark');
    themeIcon.className = 'bi bi-sun';
  } else {
    html.removeAttribute('data-theme');
    themeIcon.className = 'bi bi-moon-stars';
  }
}

// ===== Formularz (mailto) =====
function handleSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`Wiadomość ze strony – ${name}`);
  const body = encodeURIComponent(
    `Imię i nazwisko: ${name}
Email: ${email}

Wiadomość:
${message}`
  );

  window.location.href = `mailto:twoj@email.pl?subject=${subject}&body=${body}`;
  e.target.reset();
  return false;
}

// ===== Płynne przewijanie + zamykanie menu mobilnego =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();

      const navbarCollapse = document.querySelector('.navbar-collapse');
      const isMenuOpen = navbarCollapse.classList.contains('show');

      if (isMenuOpen) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      }

      // Oblicz wysokość zamkniętego paska nawigacji
      const navbar = document.querySelector('.navbar');
      const offset = navbar ? navbar.offsetHeight : 70;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    }
  });
});
