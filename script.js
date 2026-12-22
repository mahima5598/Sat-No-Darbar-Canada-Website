const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const eventGallery = document.querySelector('.event-gallery');
const galleryToggle = document.querySelector('.event-gallery__toggle');

galleryToggle.addEventListener('click', () => {
  const isPaused = galleryToggle.getAttribute('aria-pressed') === 'true';
  galleryToggle.setAttribute('aria-pressed', String(!isPaused));
  galleryToggle.textContent = isPaused ? 'Pause gallery' : 'Play gallery';
  eventGallery.classList.toggle('is-paused', !isPaused);
});
