# Ювелирная мастерская «Огранка»

Учебный проект по техническому заданию **ТЗ-25/2026**.

**Сайт:** [Открыть опубликованный проект](https://yuvelirnaya-masterskaya-ogranka.vercel.app/)

## О проекте

«Огранка» — сайт ювелирной мастерской, специализирующейся на изготовлении обручальных и помолвочных колец.

Проект объединяет каталог изделий, интерактивный конструктор колец с предварительным расчётом стоимости, раздел гравировки, информацию о мастер-классах и форму записи.

## Основные возможности

- Каталог колец с фильтрами и карточками изделий.
- Конструктор колец с выбором металла, ширины и дополнительных параметров.
- Расчёт предварительной стоимости изделия.
- Раздел гравировки и мастер-классов.
- Форма записи на примерку и мастер-класс.
- Передача заявок в Google Sheets через Google Apps Script.
- Отслеживание действий пользователей с помощью Google Analytics 4.
- UTM-разметка для определения источников переходов.

## Технологии

| Технология | Назначение |
|---|---|
| HTML5 | Структура страниц |
| CSS3 | Стилизация и адаптивная вёрстка |
| JavaScript | Интерактивность и логика |
| Vercel | Публикация сайта |
| Google Analytics 4 | Веб-аналитика |
| Google Tag Assistant | Проверка аналитики |
| Google Apps Script | Обработка заявок |
| Google Sheets | Хранение заявок |

## Аналитика и интеграции

Идентификатор измерения GA4: `G-YE8RNMXKEG`.

В DebugView проверены события:
- `page_view`;
- `click`;
- `ring_build`;
- `ring_filter`.

Контрольный сценарий конструктора И-13: золото 585, ширина 3 мм, гравировка. Итоговая стоимость — **27 500 ₽**.

Интеграция формы с Google Sheets проверена на тестовой заявке. Реализована защита от повторной записи по `request_id`.

UTM-проверки:
- U-01 — параметры дошли до сохранённой тестовой заявки в Google Sheets.
- U-04 — все четыре параметра корректно заполнили скрытые поля формы.

Событие `generate_lead` предусмотрено в коде, но его появление в DebugView отдельно пока не подтверждено. Полноценный дашборд DataLens/Looker Studio ещё не создан.

## Документация проекта

| Документ | Ссылка |
|---|---|
| Отчёт по проекту | [docs/report.md](docs/report.md) |
| Описание проекта | [docs/opisanie.md](docs/opisanie.md) |
| Требования | [docs/requirements.md](docs/requirements.md) |
| Реестр UTM-ссылок | [docs/utm.csv](docs/utm.csv) |
| Схема интеграций | [docs/scheme.png](docs/scheme.png) |
| Речь для защиты | [docs/speech.md](docs/speech.md) |
| План презентации | [docs/slides_plan.md](docs/slides_plan.md) |
| Чек-лист доказательств | [docs/evidence_checklist.md](docs/evidence_checklist.md) |
| Оставшиеся задачи | [docs/remaining_work.md](docs/remaining_work.md) |
| Скриншоты | [screens/README.md](screens/README.md) |

## Учебная практика

Отдельный репозиторий с отчётами по парам и скриншотами:

[Открыть репозиторий учебной практики](https://github.com/skywaJlker192/winter-practice-2026-template)

Результаты третьего дня:

- [Пара 1 — Подключение GA4](https://github.com/skywaJlker192/winter-practice-2026-template/tree/main/work/day-03/pair-01)
- [Пара 2 — События GA4](https://github.com/skywaJlker192/winter-practice-2026-template/tree/main/work/day-03/pair-02)
- [Пара 3 — Google Sheets и Apps Script](https://github.com/skywaJlker192/winter-practice-2026-template/tree/main/work/day-03/pair-03)
- [Пара 4 — UTM-разметка](https://github.com/skywaJlker192/winter-practice-2026-template/tree/main/work/day-03/pair-04)

---

**Статус:** основной сайт опубликован, базовые аналитические события и интеграция заявок проверены. Незавершённые проверки отдельно указаны в документации.
