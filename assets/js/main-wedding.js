AOS.init();

const scrollRevealOption = {
  origin: 'bottom',
  distance: '50px',
  duration: 1000,
};

ScrollReveal().reveal('.banner-mockup', scrollRevealOption);
ScrollReveal().reveal('.banner-title', { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal('.banner-des', { ...scrollRevealOption, delay: 700 });
ScrollReveal().reveal('.banner-container .btn', { ...scrollRevealOption, delay: 1000 });
ScrollReveal().reveal('.dress-item', { ...scrollRevealOption, delay: 1000 });
ScrollReveal().reveal('.dress-item:nth-child(2)', { ...scrollRevealOption, delay: 1500 });
ScrollReveal().reveal('.dress-item:nth-child(3)', { ...scrollRevealOption, delay: 2000 });
ScrollReveal().reveal('.dress-item:nth-child(4)', { ...scrollRevealOption, delay: 2500 });
ScrollReveal().reveal('.dress-item:nth-child(5)', { ...scrollRevealOption, delay: 3000 });
ScrollReveal().reveal('.dress-item:nth-child(6)', { ...scrollRevealOption, delay: 3500 });

Fancybox.bind('[data-fancybox]', {});

const audio = document.querySelector('#audio');
const audioButton = document.querySelector('.toggleAudio');
const mutedMark = audioButton.querySelector('.audio-muted-mark');
const allMedia = document.querySelectorAll('video, audio');

const loadAudio = () => {
  const source = audio.querySelector('source[data-src]');
  if (!source) return;

  source.src = source.dataset.src;
  source.removeAttribute('data-src');
  audio.load();
};

const updateAudioButton = (isPlaying) => {
  mutedMark.classList.toggle('is-hidden', isPlaying);
  audioButton.setAttribute('aria-pressed', String(isPlaying));
};

audioButton.addEventListener('click', async () => {
  loadAudio();

  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      console.error('Không thể phát nhạc:', error);
    }
  } else {
    audio.pause();
  }
});

allMedia.forEach((media) => {
  media.addEventListener('play', () => {
    allMedia.forEach((otherMedia) => {
      if (otherMedia !== media && !otherMedia.paused) {
        otherMedia.pause();
      }
    });

    if (media === audio) updateAudioButton(true);
  });
});

audio.addEventListener('pause', () => updateAudioButton(false));

const navLinks = Array.from(document.querySelectorAll('.site-nav__link[data-nav-section]'));
const navSections = navLinks
  .map((link) => document.getElementById(link.dataset.navSection))
  .filter(Boolean);
const backToTopButton = document.querySelector('.back-to-top');

const setActiveNav = (sectionId) => {
  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.dataset.navSection === sectionId);
  });
};

const updateBackToTop = () => {
  if (!backToTopButton) return;
  const shouldShow = window.scrollY > window.innerHeight * 0.6;
  backToTopButton.hidden = false;
  backToTopButton.classList.toggle('is-visible', shouldShow);
};

const updateActiveSection = () => {
  const offset = window.innerHeight * 0.35;
  let currentId = navSections[0]?.id;

  navSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= offset) {
      currentId = section.id;
    }
  });

  if (currentId) setActiveNav(currentId);
};

if (backToTopButton) {
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

window.addEventListener('scroll', () => {
  updateBackToTop();
  updateActiveSection();
}, { passive: true });

updateBackToTop();
updateActiveSection();