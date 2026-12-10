document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signup');
  if (!form) return;

  const fio = document.getElementById('fio');
  const phone = document.getElementById('phone');
  const email = document.getElementById('email');
  const course = document.getElementById('course');
  const agree = document.getElementById('agree');
  const statusEl = document.getElementById('form-status');

  const RE_FIO   = /^[А-Яа-яЁё\s]+$/;                     // кириллица и пробелы
  const RE_PHONE = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;     // +7(XXX)-XXX-XX-XX
  const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;        // формат e-mail

  phone.addEventListener('input', () => {
    let d = phone.value.replace(/\D/g, ''); // только цифры
    if (d.length === 0) {
      phone.value = '';
      return;
    }
    if (d[0] === '8') d = '7' + d.slice(1); // 8 -> 7
    if (d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);

    let out = '+7';
    if (d.length > 1) out += '(' + d.slice(1, 4);
    if (d.length >= 4) out += ')';
    if (d.length > 4) out += '-' + d.slice(4, 7);
    if (d.length > 7) out += '-' + d.slice(7, 9);
    if (d.length > 9) out += '-' + d.slice(9, 11);

    phone.value = out;
  });

  function setError(input, msg) {
    const field = input.closest('.field');
    field.classList.toggle('field--error', Boolean(msg));
    field.querySelector('.field__error').textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate() {
    let ok = true;

    if (!RE_FIO.test(fio.value.trim())) {
      setError(fio, 'Только кириллица и пробелы');
      ok = false;
    } else {
      setError(fio);
    }

    if (!RE_PHONE.test(phone.value)) {
      setError(phone, 'Формат +7(XXX)-XXX-XX-XX');
      ok = false;
    } else {
      setError(phone);
    }

    if (!RE_EMAIL.test(email.value.trim())) {
      setError(email, 'Некорректный e-mail');
      ok = false;
    } else {
      setError(email);
    }

    if (!course.value) {
      setError(course, 'Выберите курс');
      ok = false;
    } else {
      setError(course);
    }

    if (!agree.checked) {
      setError(agree, 'Необходимо согласие на обработку данных');
      ok = false;
    } else {
      setError(agree);
    }

    return ok;
  }

  function sendToServer() {
    statusEl.textContent = 'Заявка успешно отправлена! Мы скоро свяжемся с вами.';
    form.reset();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    if (!validate()) return;
    sendToServer();
  });

  [fio, phone, email, course].forEach(el => {
    el.addEventListener('blur', validate);
  });
  agree.addEventListener('change', validate);
});