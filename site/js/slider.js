const track = document.querySelector('.slider__track');
const sliderBox = document.querySelector('.slider');

if (track && sliderBox) {
  const slides = track.children.length;
  const dots = document.querySelectorAll('.slider__dot');
  const prevBtn = document.querySelector('.slider__arrow--prev');
  const nextBtn = document.querySelector('.slider__arrow--next');
  let index = 0;

  function go(i) {
    index = (i + slides) % slides;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, k) => dot.classList.toggle('slider__dot--active', k === index));
  }

  if (prevBtn) prevBtn.addEventListener('click', () => go(index - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => go(index + 1));
  dots.forEach((dot, k) => dot.addEventListener('click', () => go(k)));

  let timer = setInterval(() => go(index + 1), 4000);

  function stopAutoplay() {
    clearInterval(timer);
  }

  function startAutoplay() {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 4000);
  }

  sliderBox.addEventListener('mouseenter', stopAutoplay);
  sliderBox.addEventListener('focusin', stopAutoplay);
  sliderBox.addEventListener('mouseleave', startAutoplay);
  sliderBox.addEventListener('focusout', startAutoplay);
}