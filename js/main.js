/* KTÜ Web Tasarımı Projesi - Temel Etkileşimler */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobil Hamburger Menü
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // 2. Haberler Sayfası: Kategori Filtreleme ve Arama
  const filterButtons = document.querySelectorAll('.filter-btn');
  const newsCards = document.querySelectorAll('.card[data-category]');
  const searchInput = document.querySelector('.search-input');

  if (filterButtons.length > 0 && newsCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const selected = btn.getAttribute('data-filter');
        newsCards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          if (selected === 'all' || cat === selected) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  if (searchInput && newsCards.length > 0) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase().trim();
      newsCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(term) ? 'flex' : 'none';
      });
    });
  }

  // 3. İletişim Sayfası: SSS Akordiyon
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach((header) => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      if (item) {
        item.classList.toggle('active');
      }
    });
  });

  // 4. İletişim Formu Gönderimi
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formFeedback.classList.add('show');
      contactForm.reset();
    });
  }

  // 5. Hero Video Büyütme Modalı
  const heroSection = document.getElementById('heroSection');
  const videoModal = document.getElementById('videoModal');
  const closeVideoModal = document.getElementById('closeVideoModal');
  const modalVideo = document.getElementById('modalVideo');

  if (heroSection && videoModal && modalVideo) {
    heroSection.addEventListener('click', (e) => {
      // Butonlara veya linklere tıklandıysa modalı açma
      if (e.target.closest('a, button')) return;

      videoModal.classList.add('active');
      videoModal.setAttribute('aria-hidden', 'false');
      modalVideo.currentTime = 0;
      modalVideo.play();
    });

    const closeModal = () => {
      videoModal.classList.remove('active');
      videoModal.setAttribute('aria-hidden', 'true');
      modalVideo.pause();
    };

    if (closeVideoModal) {
      closeVideoModal.addEventListener('click', closeModal);
    }

    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal.classList.contains('active')) {
        closeModal();
      }
    });
  }
});
