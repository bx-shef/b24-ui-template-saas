const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173'

async function verify(browser, width, colorScheme) {
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 900 },
    colorScheme,
    permissions: ['clipboard-read', 'clipboard-write']
  })
  try {
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    async function visit(path) {
      const response = await page.goto(base + path)
      assert.equal(response.status(), 200, path)
      await page.waitForFunction(() => {
        const app = document.querySelector('#__nuxt')?.__vue_app__
        return app && !app.config.globalProperties.$nuxt?.isHydrating
      })
    }
    async function follow(path) {
      await page.locator('a[href="' + path + '"]').filter({ visible: true }).last().click()
      await page.waitForURL(base + path)
    }
    async function checkIcons(names) {
      for (const name of names) {
        const icon = page.locator('main').locator('[class*="' + (name.includes(':') ? name : 'bx24:' + name) + '"]').filter({ visible: true }).first()
        await icon.waitFor({ state: 'visible' })
        await page.waitForFunction(el => {
          const style = getComputedStyle(el)
          return style.maskImage !== 'none' || style.backgroundImage !== 'none'
        }, await icon.elementHandle())
      }
    }
    async function checkAir(button, primary) {
      const colors = await button.evaluate((element, filled) => {
        const style = getComputedStyle(element)
        const token = name => style.getPropertyValue(name).trim()
        return {
          background: token('--ui-btn-background'),
          color: token('--ui-btn-color'),
          expectedBackground: token(filled ? '--ui-color-accent-main-primary-alt' : '--ui-color-design-tinted-bg'),
          expectedColor: token(filled ? '--ui-color-design-filled-content' : '--ui-color-design-tinted-content')
        }
      }, primary)
      assert.ok(colors.expectedBackground && colors.expectedColor)
      assert.equal(colors.background, colors.expectedBackground)
      assert.equal(colors.color, colors.expectedColor)
    }
    await visit('/')
    await checkAir(page.getByRole('link', { name: 'Сравнить тарифы', exact: true }).first(), true)
    await checkIcons(['outline-product', 'outline-shield', 'outline-developer-resources', 'outline-stress', 'outline-moon', 'outline-earth', 'outline-palette', 'lucide:accessibility', 'outline-search', 'outline-circle-check', 'outline-settings'])

    assert.equal(await page.locator('html').getAttribute('lang'), 'ru')
    assert.ok(await page.title())
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await page.keyboard.press('Tab')
    assert.ok(await page.evaluate(() => document.activeElement !== document.body))
    await page.getByRole('link', { name: 'Сравнить тарифы', exact: true }).first().click()
    await page.waitForURL(base + '/pricing')
    await checkIcons(['common-service-bitrix24', 'common-service-crm', 'outline-task', 'outline-calendar', 'main-disk'])
    const preview = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'))
    assert.equal(preview.origin, 'https://saas.templates.bx-shef.by')
    const png = await page.request.get(base + preview.pathname)
    assert.equal(png.status(), 200)
    const bytes = await png.body()
    assert.equal(bytes.readUInt32BE(16), 1200)
    assert.equal(bytes.readUInt32BE(20), 630)
    async function checkPlans(cycle) {
      const links = page.locator('a[href*="/signup?plan="]')
      assert.equal(await links.count(), 3)
      await checkAir(links.and(page.locator('.--style-filled')), true)
      await checkAir(links.and(page.locator('.--style-tinted')).first(), false)
      for (const [index, name] of ['Мастер', 'Бригада', 'Сеть участков'].entries()) {
        const url = new URL(await links.nth(index).getAttribute('href'), base)
        assert.equal(url.searchParams.get('plan'), name)
        assert.equal(url.searchParams.get('cycle'), cycle)
      }
    }
    await checkPlans('month')
    await page.getByRole('tab', { name: 'Год', exact: true }).click()
    await checkPlans('year')
    assert.equal(await page.getByRole('tab', { name: 'Год', exact: true }).getAttribute('aria-selected'), 'true')
    const year = page.getByRole('tab', { name: 'Год', exact: true })
    assert.ok((await year.boundingBox()).height >= 44)
    await page.getByRole('link', { name: 'Выбрать «Бригада»' }).click()
    await page.getByText('Тариф «Бригада» · 590 BYN за год').waitFor()
    await page.getByRole('link', { name: 'Изменить тариф' }).click()
    await page.waitForURL('**/pricing?cycle=year')
    assert.equal(await year.getAttribute('aria-selected'), 'true')
    // Open a direct link independently so it cannot cancel Nuxt prefetches
    // still running in the tab that just returned from signup.
    const direct = await context.newPage()
    direct.on('pageerror', error => errors.push(error.message))
    direct.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    const response = await direct.goto(base + '/pricing?cycle=year')
    assert.equal(response.status(), 200)
    await direct.locator('[role="tab"][aria-selected="true"]').filter({ hasText: 'Год' }).waitFor()
    assert.match(await direct.getByRole('link', { name: 'Выбрать «Бригада»' }).getAttribute('href'), /cycle=year/)
    await page.bringToFront()
    await page.getByRole('tab', { name: 'Месяц', exact: true }).click()
    await page.getByRole('link', { name: 'Выбрать «Мастер»' }).click()
    await page.getByText('Тариф «Мастер» · 19 BYN за месяц').waitFor()
    if (width === 390) {
      for (const viewport of [{ width: 360, height: 640 }, { width: 844, height: 390 }]) {
        await page.setViewportSize(viewport)
        const back = await page.getByRole('link', { name: /На главную/ }).boundingBox()
        const heading = await page.getByRole('heading', { name: 'Регистрация в демо' }).boundingBox()
        assert.ok(back.y >= 0 && back.y + back.height <= heading.y, 'Заголовок и возврат должны быть доступны без перекрытия')
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
      }
      await page.setViewportSize({ width, height: 844 })
    }
    await page.getByRole('link', { name: /На главную/ }).click()
    await page.waitForURL(base + '/')
    await follow('/blog')
    await page.getByRole('link', { name: /Передача незакрытой заявки/ }).first().click()
    await page.waitForURL('**/blog/shift-handover')
    await page.locator('.reading h2').first().waitFor()
    const sizes = await page.evaluate(() => ['h1', '.reading h2'].map(selector => parseFloat(getComputedStyle(document.querySelector(selector)).fontSize)))
    assert.ok(sizes[0] > sizes[1])
    const card = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'))
    const image = await page.request.get(base + card.pathname)
    assert.equal(image.status(), 200)
    const body = await image.body()
    assert.deepEqual([body.readUInt32BE(16), body.readUInt32BE(20)], [1200, 630])
    await follow('/changelog')
    await page.locator('article').nth(9).waitFor()
    assert.equal(await page.locator('article').count(), 10)
    await follow('/signup')
    assert.doesNotMatch(await page.title(), /Маршрут · Маршрут/)
    for (const name of ['Google', 'GitHub']) {
      await checkAir(page.getByRole('button', { name, exact: true }), false)
      await page.getByRole('button', { name, exact: true }).click()
      await page.getByText('Пример входа через ' + name, { exact: true }).first().waitFor()
    }
    await page.getByLabel('Email', { exact: true }).fill('не email')
    await page.getByRole('button', { name: 'Проверить регистрацию' }).click()
    const nameError = page.getByText('Укажите имя для демонстрации.')
    await nameError.waitFor()
    await page.getByLabel('Имя в демо').fill('Тест формы')
    await nameError.waitFor({ state: 'hidden' })
    await page.getByText('Укажите корректный email.').waitFor()
    await page.getByLabel('Email', { exact: true }).fill('demo@example.org')
    await page.getByLabel('Демо-пароль', { exact: true }).fill('test-only-password')
    await page.getByRole('button', { name: 'Проверить регистрацию' }).click()
    await page.getByRole('status').filter({ hasText: 'Форма заполнена' }).waitFor()
    await follow('/login')
    await page.getByLabel('Email', { exact: true }).fill('demo@example.org')
    await page.getByLabel('Демо-пароль', { exact: true }).fill('short')
    await page.getByRole('button', { name: 'Проверить вход' }).click()
    await page.getByText('Введите не менее 8 символов.').waitFor()
    await page.getByLabel('Демо-пароль', { exact: true }).fill('test-only-password')
    await page.getByRole('button', { name: 'Проверить вход' }).click()
    await page.getByRole('status').filter({ hasText: 'Форма заполнена' }).waitFor()
    const missingUrl = base + '/test-missing-page'
    const missingPage = await context.newPage()
    missingPage.on('pageerror', error => errors.push(error.message))
    missingPage.on('console', message => {
      if (message.type() !== 'error') return
      if (message.location().url === missingUrl && /Failed to load resource.*404/.test(message.text())) return
      errors.push(message.text())
    })
    const missing = await missingPage.goto(missingUrl)
    assert.equal(missing.status(), 404)
    await missingPage.getByRole('heading', { name: 'Страница не найдена' }).waitFor()
    await missingPage.waitForFunction(() => {
      const app = document.querySelector('#__nuxt')?.__vue_app__
      return app && !app.config.globalProperties.$nuxt?.isHydrating
    })
    await missingPage.keyboard.press('Control+k')
    const search = missingPage.getByPlaceholder('Поиск по документации')
    await search.fill('гарантии')
    await missingPage.getByRole('option').filter({ hasText: /гарантии/ }).first().waitFor()
    await search.press('Escape')
    await missingPage.getByRole('button', { name: 'На главную', exact: true }).click()
    await missingPage.waitForURL(base + '/')
    await missingPage.close()
    assert.deepEqual(errors, [])
    console.log('PASS', width, colorScheme)
  } finally {
    await context.close()
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    for (const width of [390, 1440]) {
      for (const theme of ['light', 'dark']) await verify(browser, width, theme)
    }
  } finally {
    await browser.close()
  }
}

run().catch(error => { console.error(error); process.exitCode = 1 })
