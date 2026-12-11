-- Контрольные запросы (День 10)
USE language_portal;

-- 1. Заявки с названием курса, новые сверху
SELECT a.id, a.fio, a.phone, a.email, c.title AS course, a.created_at
FROM applications a JOIN courses c ON c.id = a.course_id
ORDER BY a.created_at DESC;

-- 2. Число заявок по курсам
SELECT c.title, COUNT(a.id) AS total
FROM courses c LEFT JOIN applications a ON a.course_id = c.id
GROUP BY c.id;

-- 3. Тест-кейс ТЗ: китайский, комфортный, 10 занятий = 7600 руб.
SELECT p.lesson_price * 10 AS total
FROM course_prices p
JOIN courses c ON c.id = p.course_id
JOIN tariffs t ON t.id = p.tariff_id
WHERE c.code = 'chinese' AND t.title = 'Комфортный';

-- 4. Проверка ограничений: обе вставки должны упасть
-- INSERT INTO applications (fio, phone, email, course_id) VALUES ('Тест', '89123456789', 't@t.ru', 1); -- неверный телефон
-- INSERT INTO applications (fio, phone, email, course_id) VALUES ('Тест', '+7(912)-345-67-89', 't@t.ru', 99); -- нет курса
