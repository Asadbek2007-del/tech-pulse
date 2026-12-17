document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.mobile-menu-btn');
  if (menuBtn && header) {
    menuBtn.addEventListener('click', () => {
      header.classList.toggle('menu-open');
      const expanded = header.classList.contains('menu-open');
      menuBtn.setAttribute('aria-expanded', String(expanded));
    });
  }

  // 2. News Category Filter (Home page)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const storyCards = document.querySelectorAll('.story-card');
  if (filterBtns.length && storyCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.dataset.filter;

        storyCards.forEach(card => {
          if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 3. Expert / Director Card Toggle (About page)
  const toggleBtns = document.querySelectorAll('.card-toggle-btn');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.director-card');
      if (card) {
        card.classList.toggle('is-flipped');
      }
    });
  });

  // 4. Contact Form Validation (Contact page)
  const form = document.getElementById('contactForm');
  const successBox = document.getElementById('formSuccess');

  if (form) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      const requiredFields = form.querySelectorAll('[data-required="true"]');

      requiredFields.forEach(field => {
        const group = field.closest('.form-group');
        const value = field.value.trim();
        let fieldValid = value.length > 0;

        if (field.type === 'email' && value.length > 0) {
          fieldValid = emailPattern.test(value);
        }

        if (!fieldValid) {
          group.classList.add('has-error');
          isValid = false;
        } else {
          group.classList.remove('has-error');
        }
      });

      if (isValid) {
        form.reset();
        if (successBox) {
          successBox.classList.add('visible');
        }
      } else if (successBox) {
        successBox.classList.remove('visible');
      }
    });

    form.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.closest('.form-group')?.classList.remove('has-error');
      });
    });
  }
});
