const burgerBtn = document.querySelector('.burger');
const navMenu = document.querySelector('.nav');

if (burgerBtn && navMenu) {
  burgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('nav--open');
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
  });
}