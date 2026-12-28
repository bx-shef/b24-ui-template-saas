# Карта проекта SaaS

Последняя сверка — 2026-12-28.

## Основной сценарий

Сайт сервиса с тарифами, статьями и демонстрационными формами. На /pricing смените период и проверьте перерасчёт цен в BYN. На /signup отправьте пустую форму и исправьте ошибку по подсказке. Регистрация демонстрационная, реальный аккаунт не создаётся.

[Оригинал Nuxt UI для сравнения](https://github.com/nuxt-ui-templates/saas/tree/68a523f70c56452a7aa72debdf930fc84ae82ab1) · [Публичное демо](https://saas.templates.bx-shef.by/) · [Браузерная проверка](../tests/browser.cjs)

## Архитектура и зависимости

Nuxt. [Маршруты](../app/pages/) и [компоненты](../app/components/) отвечают за интерфейс. [Материалы страниц](../content/). [Статические файлы](../public/).

Используются `@bxshefby/b24ui-nuxt@3.2.0` и `@bxshefby/icons-json@0.7.2`. [Команды и зависимости](../package.json) · [Зафиксированные версии](../package-lock.json)

## Запуск и проверка

Потребуются Node.js 24 и npm. Для основного сценария не нужны внешние ключи.

В корне проекта выполните `npm ci`, затем `npm run dev`. Откройте адрес из терминала. Повторите основной сценарий при ширине 390 и 1440 px в обеих темах, проверьте фокус при работе с клавиатурой.

Остановите сервер разработки. Перед PR выполните проверки по порядку.

```sh
npm run lint
npm run typecheck
npm run build
```

Для просмотра сборки используйте `npm run preview`. Настройка браузера и запуск тестов описаны в [CI](../.github/workflows/verify.yml).

## Работа с репозиторием и выкладка

Создайте ветку от актуальной `main`. Следуйте [правилам проекта](../AGENTS.md), приложите результаты проверки к PR. После ревью и успешного CI изменения попадают в `main`.

[Template images](https://github.com/bx-shef/b24-ui/actions/workflows/template-images.yml) собирает демо из `main` по [каталогу](https://github.com/bx-shef/b24-ui/blob/main/docs/content/templates.yml). Сборка заменяет [локальную заготовку](../template-build.json). В [манифесте стенда](https://saas.templates.bx-shef.by/template-build.json) сравните `sourceSha` с [последним коммитом](https://github.com/bx-shef/b24-ui-template-saas/commits/main/). Поле `runId` указывает на запуск сборки в b24-ui. При расхождении проверьте [порядок выкладки](https://github.com/bx-shef/b24-ui/blob/main/deploy/templates/README.md). Обновлять SHA вручную не требуется.

## Открытые задачи

[Текущие задачи шаблона](https://github.com/bx-shef/b24-ui-template-saas/issues?q=is%3Aissue+is%3Aopen) · [Открытые задачи библиотеки](https://github.com/bx-shef/b24-ui/issues?q=is%3Aissue+is%3Aopen)
