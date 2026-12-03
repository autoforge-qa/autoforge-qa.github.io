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

// ===== Formularz (Web3Forms) =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  const isEn = document.documentElement.lang === 'en';
  const msg = {
    sendingBtn: isEn ? 'Sending...' : 'Wysyłanie...',
    sendingText: isEn ? 'Sending message...' : 'Przesyłanie wiadomości...',
    success: isEn ? 'Thank you! Your message has been sent.' : 'Dziękuję! Wiadomość została wysłana.',
    error: isEn ? 'Failed to send message. Please try again or email directly.' : 'Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz bezpośrednio na email.',
    network: isEn ? 'Connection error. Please check your internet and try again.' : 'Błąd połączenia. Sprawdź internet i spróbuj ponownie.',
    defaultBtn: isEn ? 'Send Message' : 'Wyślij wiadomość'
  };

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = msg.sendingBtn;
    formStatus.className = 'small mt-3 text-secondary';
    formStatus.textContent = msg.sendingText;

    try {
      const formData = new FormData(contactForm);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        formStatus.className = 'small mt-3 text-success';
        formStatus.textContent = msg.success;
        contactForm.reset();
      } else {
        formStatus.className = 'small mt-3 text-danger';
        formStatus.textContent = msg.error;
      }
    } catch (error) {
      formStatus.className = 'small mt-3 text-danger';
      formStatus.textContent = msg.network;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = msg.defaultBtn;
    }
  });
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
