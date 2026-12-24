// 手機版導覽選單
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

// Lightbox：點擊作品圖片放大，支援上一張、下一張與 ESC 關閉
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const imageLinks = Array.from(document.querySelectorAll('.lightbox-link'));
  const lightboxImage = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('figcaption');
  const closeButton = lightbox.querySelector('.lightbox-close');
  const previousButton = lightbox.querySelector('.lightbox-prev');
  const nextButton = lightbox.querySelector('.lightbox-next');
  let currentIndex = 0;

  function showImage(index) {
    if (imageLinks.length === 0) return;
    currentIndex = (index + imageLinks.length) % imageLinks.length;
    const link = imageLinks[currentIndex];
    lightboxImage.src = link.href;
    lightboxImage.alt = link.querySelector('img').alt;
    lightboxCaption.textContent = link.dataset.caption || '';
  }

  function openLightbox(index) {
    showImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  imageLinks.forEach((link, index) => {
    link.addEventListener('click', event => {
      event.preventDefault();
      openLightbox(index);
    });
  });

  closeButton?.addEventListener('click', closeLightbox);
  previousButton?.addEventListener('click', () => showImage(currentIndex - 1));
  nextButton?.addEventListener('click', () => showImage(currentIndex + 1));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}
