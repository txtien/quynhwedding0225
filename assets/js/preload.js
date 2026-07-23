document.addEventListener('DOMContentLoaded', () => {
  window.setTimeout(() => {
    document.querySelectorAll('.screen-loading').forEach((element) => {
      element.hidden = true;
    });
    document.body.classList.remove('loading');
  }, 2000);
});