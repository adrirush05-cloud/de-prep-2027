const calcBox = document.querySelector('.calc-box');

if (calcBox) {
  const PRICE = { 45: 1100, 60: 1400, 90: 1900 };
  const TARIFF = {
    'Выгодный': 1,
    'Комфортный': 1.35,
    'Усиленный': 1.8
  };

  let duration = 60;
  let count = 10;
  let tariffName = 'Комфортный';

  const courseSelect = document.querySelector('#calc-course');
  const pills = document.querySelectorAll('.calc-pill');
  const counterBtns = document.querySelectorAll('.calc-counter__btn');
  const countVal = document.querySelector('.calc-counter__val');
  const tariffCards = document.querySelectorAll('.tariff-card');

  const totalEl = document.querySelector('.calc-summary__total');
  const formulaEl = document.querySelector('.calc-summary__formula');
  const metaEl = document.querySelector('.calc-summary__meta');

  function formatRub(num) {
    return new Intl.NumberFormat('ru-RU').format(num) + ' ₽';
  }

  function calc() {
    const basePrice = PRICE[duration];
    const coeff = TARIFF[tariffName];
    const oneLessonPrice = Math.round(basePrice * coeff);
    const total = Math.round(basePrice * count * coeff);

    tariffCards.forEach(card => {
      const name = card.querySelector('.tariff-card__name').textContent.trim();
      const priceEl = card.querySelector('.tariff-card__price');
      if (priceEl && TARIFF[name]) {
        priceEl.textContent = `${formatRub(Math.round(basePrice * TARIFF[name]))} / занятие`;
      }
    });

    const courseTitle = courseSelect.options[courseSelect.selectedIndex].text;
    totalEl.textContent = formatRub(total);
    formulaEl.textContent = `${basePrice} × ${count} × ${coeff} (${oneLessonPrice} ₽ / занятие)`;
    metaEl.textContent = `${courseTitle} · ${tariffName} · ${duration} мин`;
  }

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('calc-pill--active'));
      pill.classList.add('calc-pill--active');
      duration = parseInt(pill.textContent, 10);
      calc();
    });
  });

  if (counterBtns.length === 2) {
    counterBtns[0].addEventListener('click', () => {
      if (count > 4) {
        count--;
        countVal.textContent = count;
        calc();
      }
    });

    counterBtns[1].addEventListener('click', () => {
      if (count < 999999999) {
        count++;
        countVal.textContent = count;
        calc();
      }
    });
  }

  tariffCards.forEach(card => {
    card.addEventListener('click', () => {
      tariffCards.forEach(c => c.classList.remove('tariff-card--active'));
      card.classList.add('tariff-card--active');
      tariffName = card.querySelector('.tariff-card__name').textContent.trim();
      calc();
    });
  });

  courseSelect.addEventListener('change', calc);
  calc();
}