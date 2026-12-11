-- Языковой портал: структура БД (День 10)
-- MariaDB 10.4 / utf8mb4
DROP DATABASE IF EXISTS language_portal;
CREATE DATABASE language_portal
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE language_portal;

-- Курсы (карточки на странице «Курсы»)
CREATE TABLE courses (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code        VARCHAR(20)   NOT NULL UNIQUE,      -- english / chinese / italian / spanish
  title       VARCHAR(120)  NOT NULL,
  price_from  DECIMAL(10,2) NOT NULL,             -- «от 500 руб.»
  description VARCHAR(500)  NOT NULL,
  image       VARCHAR(255)  DEFAULT NULL
) ENGINE=InnoDB;

-- Тарифы калькулятора
CREATE TABLE tariffs (
  id          TINYINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(30)  NOT NULL UNIQUE,       -- Выгодный / Комфортный / Усиленный
  description VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- Цена одного занятия: курс × тариф
CREATE TABLE course_prices (
  course_id  INT UNSIGNED     NOT NULL,
  tariff_id  TINYINT UNSIGNED NOT NULL,
  lesson_price DECIMAL(10,2)  NOT NULL,
  PRIMARY KEY (course_id, tariff_id),
  CONSTRAINT fk_price_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  CONSTRAINT fk_price_tariff FOREIGN KEY (tariff_id) REFERENCES tariffs(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Заявки с формы записи
CREATE TABLE applications (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  fio        VARCHAR(150) NOT NULL,
  phone      CHAR(17)     NOT NULL,               -- +7(XXX)-XXX-XX-XX
  email      VARCHAR(120) NOT NULL,
  course_id  INT UNSIGNED NOT NULL,
  consent    TINYINT(1)   NOT NULL DEFAULT 1,
  status     ENUM('new','in_work','enrolled','rejected') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_app_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE RESTRICT,
  CONSTRAINT chk_consent CHECK (consent = 1),
  CONSTRAINT chk_phone   CHECK (phone REGEXP '^\\+7\\([0-9]{3}\\)-[0-9]{3}-[0-9]{2}-[0-9]{2}$'),
  INDEX idx_app_created (created_at)
) ENGINE=InnoDB;
