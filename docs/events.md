# Реестр событий GA4 — ТЗ-25/2026

| Событие | Где/условие | Параметры | Тип/статус на старте |
|---|---|---|---|
| page_view | загрузка страницы | page_location, page_title | Enhanced measurement после подключения GA4 |
| scroll | прокрутка до 90% | percent_scrolled | Enhanced measurement |
| click | внешняя ссылка | link_url, outbound | Enhanced measurement |
| file_download | скачивание PDF | file_name, file_extension | Enhanced measurement |
| form_start | первое взаимодействие с формой | form_id | Enhanced measurement / проверка |
| form_submit | отправка формы | form_id | Enhanced measurement / проверка |
| generate_lead | только после ответа Apps Script ok:true | lead_type, lead_metal, value, currency | Ожидает подключения приёмника |
| cta_click | нажатие CTA | button_name, page_section | Маркировка data-event |
| ring_filter | изменение фильтра каталога | metal, style | Реализовано в интерфейсе |
| view_item | переход с карточки модели | item_id | Реализовано в интерфейсе |
| ring_build | изменение параметров конструктора | metal, width_mm, stone, total_price | Реализовано в интерфейсе |
| engraving_preview | изменение надписи/шрифта | font_name, text_length | Реализовано в интерфейсе |
| ring_size_calc | расчёт размера | method, ring_size | Реализовано в интерфейсе |
| workshop_view | открытие страницы мастер-класса | page_section | Реализовано в интерфейсе |
| contact_click | телефон/e-mail | contact_type | Маркировка data-event |
| messenger_click | кнопка Telegram/WhatsApp | messenger | Маркировка data-event |
| social_click | ссылка на соцсеть | network, page_section | Добавить при наполнении соцссылок |
| form_error | ошибка валидации/сервера | field_name, error_type | Частично реализовано |
| promo_copy | копирование SIZE5 | promo_code | Реализовано в интерфейсе |
| gallery_view | открытие фото модели крупно | item_id | Добавить lightbox/галерею |

GA4 ID пока не настроен. События нельзя считать проверенными до появления собственного ресурса и DebugView.
