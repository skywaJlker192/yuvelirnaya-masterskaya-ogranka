# Учебная практика — ТЗ-25/2026 · «Огранка»

> Пакет подготовлен по фактически проверенным результатам проекта. Не подтверждённые интеграции и аналитические показатели отмечены отдельно; условные числа нельзя выдавать за данные GA4.

| Материал | Ссылка |
|---|---|
| Репозиторий проекта | https://github.com/skywaJlker192/yuvelirnaya-masterskaya-ogranka |
| Сайт проекта | https://yuvelirnaya-masterskaya-ogranka.vercel.app/ |
| Репозиторий учебной практики (переименовать в `winter-practice-2026`) | https://github.com/skywaJlker192/winter-practice-2026-template |
| Отчёт по проекту | [docs/report.md](docs/report.md) |
| Описание проекта | [docs/opisanie.md](docs/opisanie.md) |
| Реестр UTM | [docs/utm.csv](docs/utm.csv) |
| Схема интеграций | [docs/scheme.png](docs/scheme.png) |
| Презентация PDF | [presentation/zashchita.pdf](presentation/zashchita.pdf) |
| Редактируемая презентация | [presentation/zashchita.pptx](presentation/zashchita.pptx) |
| План слайдов и доклада | [prezentaciya.md](prezentaciya.md) |
| Бланк сдачи | [kursovaya.md](kursovaya.md) |
| Чек-лист скриншотов | [work/day-03/screens/README.md](work/day-03/screens/README.md) |

## Важные подтверждённые факты

- GA4 Measurement ID сайта «Огранка»: `G-YE8RNMXKEG`.
- В DebugView наблюдались `page_view`, `click`, `ring_build`, `ring_filter`.
- Для контрольной конфигурации И-13 получено `total_price = 27500` ₽.
- Одна тестовая заявка сохранена в Google Sheets; `request_id` сформирован, статус вручную изменён с `new` на `issued`.
- Повторная отправка того же `request_id` вернула `duplicate: true`; второй строки не добавлено.

## Что ещё не завершено

- Не подтверждён `generate_lead` в DebugView/Realtime.
- Не создан дашборд DataLens/Looker Studio.
- Автоответ Instagram/ManyChat не настроен.
- Нет фактической выгрузки чисел по трафику, каналам и воронке.
- В репозитории проекта требуется добавить реальные скриншоты интерфейса и аналитики, заполнить README ссылками и создать `docs/opisanie.md` (этот файл в пакете — готовое содержимое для загрузки).

В профиле GitHub также есть отдельный учебный репозиторий GA4 Lab: https://github.com/skywaJlker192/ga4-analytics-lab-skywalker. Его Measurement ID `G-48G8X0T713` относится к другому учебному сайту, а не к «Огранке».
