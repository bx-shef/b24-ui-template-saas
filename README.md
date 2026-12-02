# Маршрут · SaaS на Битрикс24 UI

Русскоязычный порт SaaS из Nuxt UI. В примере сервисная компания выбирает тариф, открывает демосеанс и ведёт базу знаний для выездных мастеров. [Демо](https://saas.templates.bx-shef.by/) · [Upstream в закреплённой ревизии](https://github.com/nuxt-ui-templates/saas/tree/68a523f70c56452a7aa72debdf930fc84ae82ab1)

![Главная страница](screenshots/desktop.png)

На главной доступны обзорное видео, разделы возможностей, сценарии работы и регистрация. В разделе тарифов переключите расчёт с месяца на год и выберите бригаду. Форма получит выбранный тариф и период. Регистрация, вход и восстановление демонстрируют поведение форм. Для реальных аккаунтов, рассылок и биллинга подключите серверные сервисы.

Документация хранится в Markdown. Поиск находит отдельные разделы внутри статей. Например, введите «гарантии», откройте результат и проверьте порядок закрытия выезда. В блоге шесть материалов, в журнале изменений десять записей. [Документация](https://saas.templates.bx-shef.by/docs) · [Блог](https://saas.templates.bx-shef.by/blog) · [Обновления](https://saas.templates.bx-shef.by/changelog)

## Запуск

Node.js 24 и npm. Nuxt Content загружает коллекции в SQLite. Docker-сборка работает от пользователя Node, временная база контента находится в `/tmp`.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run typecheck
npm run build
node .output/server/index.mjs
```

## Устройство шаблона

Маршруты, макеты, типы коллекций и структура маркетинговой страницы перенесены из upstream. Используются B24PageHero, B24PageSection, B24PageCard, B24PageCTA, B24AuthForm, B24ContentSearch и другие компоненты B24. Тарифы и карточки блога собраны на B24PageCard и B24PageGrid. История обновлений использует B24PageCard и хронологический список. Порты профильных компонентов отслеживаются в [b24-ui#172](https://github.com/bx-shef/b24-ui/issues/172).

[Снимок мобильного экрана](screenshots/mobile.png) · [Шаблоны](https://b24-ui.bx-shef.by/templates/) · [Библиотека UI](https://b24-ui.bx-shef.by/) · [JS SDK](https://b24-js-sdk.bx-shef.by/) · [Иконки](https://b24-icons.bx-shef.by/)
