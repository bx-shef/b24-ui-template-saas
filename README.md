[Карта проекта](docs/project-map.md)

# SaaS · Bitrix24 UI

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

## Деплой в Битрикс24 Вайбкод

Для шаблона `saas` используйте профиль `catalog`. Добавьте его в корневой `vibecode.json`, сохранив другие профили, и закоммитьте файл. GitHub Action читает конфигурацию из HEAD.

```json
{
  "catalog": {
    "runtime": "node24",
    "directory": ".output",
    "start": "node server/index.mjs",
    "healthPath": "/"
  }
}
```

На Linux с Node.js 24 выполните `npm ci` и `npm run build`. В корень архива попадает содержимое `.output`. Из корня архива сервер запускается командой `node server/index.mjs` на порту 3000.

[Скопируйте workflow из Starter](https://github.com/bx-shef/b24-ui-template-starter/blob/343b5c5d4dae949ec00beeef75dd35ca901beb8b/docs/VIBECODE.md#пример-workflow-для-каталога). Сначала проверьте упаковку с выключенным `deploy`. Для отправки в приватное приложение Galaxy укажите VIBE_SERVER_ID и передайте VIBE_API_KEY и полный VIBE_ENV_JSON только защищённому шагу публикации. При обновлении укажите версию снимка в `base`.

После публикации проверьте `/`. Переключите тарифы на оплату за год и проверьте цену плана «Бригада».

[Быстрый старт](https://vibecode.bitrix24.tech/docs/quickstart) · [Deploy API](https://vibecode.bitrix24.tech/docs/infra/deploy/deploy) · [Секреты приложения](https://vibecode.bitrix24.tech/docs/applications/app-secrets)
