[Карта проекта](docs/project-map.md)

# SaaS · Bitrix24 UI

[![Поддерживается деплой в Битрикс24 Вайбкод](https://img.shields.io/badge/%D0%91%D0%B8%D1%82%D1%80%D0%B8%D0%BA%D1%8124-%D0%92%D0%B0%D0%B9%D0%B1%D0%BA%D0%BE%D0%B4-147D93)](docs/VIBECODE.md#github-actions)

«Маршрут» — шаблон SaaS на Nuxt и Bitrix24 UI для компаний выездного сервиса. Диспетчеры и руководители могут сравнить тарифы, проверить демоформы и изучить инструкции по работе с заявками.

[![SaaS — готовый шаблон приложения](screenshots/readme-cover.webp)](https://saas.templates.bx-shef.by/)

![Nuxt](https://img.shields.io/badge/Nuxt-TypeScript-4B3CD0) ![Node.js](https://img.shields.io/badge/Node.js-24-4B3CD0) [![MIT](https://img.shields.io/badge/license-MIT-4B3CD0)](LICENSE)

[Открыть демо](https://saas.templates.bx-shef.by/) · [Мобильный экран](screenshots/mobile.png) · [Архитектура, MCP, Skills и промпт для адаптации](AGENTS.md) · [Исходный шаблон](https://github.com/nuxt-ui-templates/saas/tree/68a523f70c56452a7aa72debdf930fc84ae82ab1)

```sh
git clone --branch main https://github.com/bx-shef/b24-ui-template-saas.git
cd b24-ui-template-saas
npm ci
npm run dev
```

Для запуска шаблона обязательных переменных окружения нет. 

Русскоязычный порт SaaS из Nuxt UI. В примере сервисная компания выбирает тариф, проверяет форму регистрации и ведёт базу знаний для выездных мастеров. [Демо](https://saas.templates.bx-shef.by/) · [Upstream в закреплённой ревизии](https://github.com/nuxt-ui-templates/saas/tree/68a523f70c56452a7aa72debdf930fc84ae82ab1)

![Главная страница](screenshots/desktop.png)

На главной выберите «Сравнить тарифы», переключите расчёт с месяца на год и выберите «Бригада». Регистрация покажет 590 BYN за год. По ссылке «Изменить тариф» можно вернуться к карточкам с выбранным периодом. Для проверки формы используйте вымышленные данные. Вход и регистрация проверяют поля, а кнопки Google и GitHub показывают уведомление. Для реальных аккаунтов, писем и списаний подключите серверные сервисы.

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

Маршруты, макеты, типы коллекций и структура маркетинговой страницы перенесены из upstream. Используются B24PageHero, B24PageSection, B24PageCard, B24PageCTA, B24AuthForm, B24ContentSearch и другие компоненты B24. Тарифы используют B24PricingPlans и B24PricingPlan, блог — B24BlogPosts и B24BlogPost, журнал обновлений — B24ChangelogVersions и B24ChangelogVersion. Дерево документации выводит B24ContentNavigation. Эти компоненты входят в Bitrix24 UI 2.20.0.

[Снимок мобильного экрана](screenshots/mobile.png) · [Шаблоны](https://b24-ui.bx-shef.by/templates/) · [Библиотека UI](https://b24-ui.bx-shef.by/) · [JS SDK](https://b24-js-sdk.bx-shef.by/) · [Иконки](https://b24-icons.bx-shef.by/)

## Развёртывание

### Битрикс24 Вайбкод

1. [Настройте доступ к серверу](docs/VIBECODE.md#github-actions) один раз.
2. В GitHub откройте **Actions → Вайбкод → Run workflow** и выберите `main`.
3. После успешного запуска откройте приложение в кабинете Вайбкода.
