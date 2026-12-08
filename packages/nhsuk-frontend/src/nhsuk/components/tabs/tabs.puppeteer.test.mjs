import {
  getAttribute,
  isVisible,
  render
} from '@nhsuk/frontend-helpers/puppeteer.mjs'

import { examples } from './fixtures.mjs'
import { Tabs } from './tabs.mjs'

describe('Tabs', () => {
  /** @type {ElementHandle<HTMLElement>} */
  let $component

  /** @type {ElementHandle<HTMLElement>[]} */
  let $listItems

  /** @type {ElementHandle<HTMLAnchorElement>[]} */
  let $tabs

  /** @type {ElementHandle<HTMLElement>[]} */
  let $panels

  /**
   * @template {object} HandlerContext
   * @param {keyof typeof examples} example
   * @param {BrowserRenderOptions<HandlerContext>} [browserOptions] - Puppeteer browser render options
   */
  async function initExample(example, browserOptions) {
    await render(page, 'tabs', examples[example], browserOptions)

    $component = /** @type {ElementHandle<HTMLElement>} */ (
      await page.$(`[data-module="${Tabs.moduleName}"]`)
    )

    $tabs = /** @type {ElementHandle<HTMLAnchorElement>[]} */ (
      await $component.$$('.nhsuk-tabs__tab')
    )

    $listItems = /** @type {ElementHandle<HTMLElement>[]} */ (
      await $component.$$('.nhsuk-tabs__list-item')
    )

    $panels = /** @type {ElementHandle<HTMLElement>[]} */ (
      await $component.$$('.nhsuk-tabs__panel')
    )
  }

  describe('when JavaScript is unavailable or fails', () => {
    beforeAll(async () => {
      await page.setJavaScriptEnabled(false)
      await initExample('default')
    })

    afterAll(async () => {
      await page.setJavaScriptEnabled(true)
    })

    it('falls back to making all tab panels visible', async () => {
      expect(await isVisible($panels[0])).toBe(true)
    })
  })

  describe('when JavaScript is available', () => {
    beforeAll(async () => {
      await initExample('default')
    })

    it('should indicate the open state of the first tab', async () => {
      const $firstTab = $tabs[0]
      const $firstItem = $listItems[0]

      expect(await getAttribute($firstTab, 'aria-selected')).toBe('true')
      expect(await getAttribute($firstItem, 'class')).toContain(
        'nhsuk-tabs__list-item--selected'
      )
    })

    it('should display the first tab panel', async () => {
      const $firstPanel = $panels[0]

      expect(await getAttribute($firstPanel, 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })

    it('should hide all the tab panels except for the first one', async () => {
      const $currentPanel = $panels[0]
      const $otherPanels = $panels.filter(($panel) => $panel !== $currentPanel)

      expect($otherPanels).toHaveLength(3)

      for (const $panel of $otherPanels) {
        expect(await getAttribute($panel, 'class')).toContain(
          'nhsuk-tabs__panel--hidden'
        )
      }
    })
  })

  describe('when a tab is clicked', () => {
    beforeEach(async () => {
      await initExample('default')
    })

    it('should indicate the open state of the clicked tab', async () => {
      const $secondTab = $tabs[1]
      const $secondItem = $listItems[1]

      // Click the second tab
      await $secondTab.click()

      expect(await getAttribute($secondTab, 'aria-selected')).toBe('true')
      expect(await getAttribute($secondItem, 'class')).toContain(
        'nhsuk-tabs__list-item--selected'
      )
    })

    it('should display the tab panel associated with the selected tab', async () => {
      const $secondTab = $tabs[1]
      const $secondPanel = $panels[1]

      // Click the second tab
      await $secondTab.click()

      expect(await getAttribute($secondPanel, 'id')).toBe(
        await getAttribute($secondTab, 'aria-controls')
      )

      expect(await getAttribute($secondPanel, 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })

    describe('when the tab contains a DOM element', () => {
      beforeAll(async () => {
        await initExample('default')
      })

      it('should display the tab panel associated with the selected tab', async () => {
        const $secondTab = $tabs[1]
        const $secondPanel = $panels[1]

        // Replace contents of second tab with a DOM element
        await $secondTab.evaluate(($el) => {
          $el.innerHTML = '<span>Past week</span>'
        })

        // Click the DOM element inside the second tab
        await $secondTab.$('span').then(($el) => $el?.click())

        expect(await getAttribute($secondPanel, 'id')).toBe('example-2')
        expect(await getAttribute($secondPanel, 'class')).not.toContain(
          'nhsuk-tabs__panel--hidden'
        )
      })
    })
  })

  describe('when first tab is focused and the right arrow key is pressed', () => {
    beforeEach(async () => {
      await initExample('default')
    })

    it('should indicate the open state of the next tab', async () => {
      const $firstTab = $tabs[0]
      const $secondTab = $tabs[1]
      const $secondItem = $listItems[1]

      // Press right arrow when focused on the first tab
      await $firstTab.focus()
      await page.keyboard.press('ArrowRight')

      expect(await getAttribute($secondTab, 'aria-selected')).toBe('true')
      expect(await getAttribute($secondItem, 'class')).toContain(
        'nhsuk-tabs__list-item--selected'
      )
    })

    it('should display the tab panel associated with the selected tab', async () => {
      const $firstTab = $tabs[0]
      const $secondPanel = $panels[1]

      // Press right arrow
      await $firstTab.focus()
      await page.keyboard.press('ArrowRight')

      expect(await getAttribute($secondPanel, 'id')).toBe('example-2')
      expect(await getAttribute($secondPanel, 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })
  })

  describe('when a hash associated with a tab panel is passed in the URL', () => {
    it('should indicate the open state of the associated tab', async () => {
      await initExample('default')

      await page.evaluate(() => {
        window.location.hash = '#example-2'
      })

      const $currentTab = $tabs[1]
      const $currentItem = $listItems[1]
      const $currentPanel = $panels[1]

      expect(await getAttribute($currentTab, 'aria-selected')).toBe('true')
      expect(await getAttribute($currentItem, 'class')).toContain(
        'nhsuk-tabs__list-item--selected'
      )

      expect(await getAttribute($currentPanel, 'id')).toBe('example-2')
      expect(await getAttribute($currentPanel, 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })

    it('should change the tab panel when another tab is clicked', async () => {
      await initExample('default', {
        beforeInitialisation() {
          window.location.hash = '#example-2'
        }
      })

      // Click the first tab
      await $tabs[0].click()

      expect(await getAttribute($tabs[0], 'aria-selected')).toBe('true')
      expect(await getAttribute($panels[0], 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })

    it('should change the tab panel when the URL hash changes', async () => {
      await initExample('default', {
        beforeInitialisation() {
          window.location.hash = '#example-2'
        }
      })

      await page.evaluate(() => {
        window.location.hash = '#example-3'
      })

      expect(await getAttribute($tabs[2], 'aria-selected')).toBe('true')
      expect(await getAttribute($panels[2], 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })

    it('should change the tab panel when the URL hash changes (after click on another tab)', async () => {
      await initExample('default', {
        beforeInitialisation() {
          window.location.hash = '#example-2'
        }
      })

      // Click the first tab
      await $tabs[0].click()

      await page.evaluate(() => {
        window.location.hash = '#example-3'
      })

      expect(await getAttribute($tabs[2], 'aria-selected')).toBe('true')
      expect(await getAttribute($panels[2], 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })

    it('should change the tab panel when the URL hash changes (after click on same tab)', async () => {
      await initExample('default', {
        beforeInitialisation() {
          window.location.hash = '#example-2'
        }
      })

      // Click the second tab
      await $tabs[1].click()

      await page.evaluate(() => {
        window.location.hash = '#example-3'
      })

      expect(await getAttribute($tabs[2], 'aria-selected')).toBe('true')
      expect(await getAttribute($panels[2], 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })

    it('should only change the tab panel based on hashes that are tabs', async () => {
      await initExample('with anchor in panel')

      await page.click('[href="#anchor"]')

      const activeElementId = await page.evaluate(
        () => document.activeElement?.id
      )

      expect(activeElementId).toBe('anchor')

      expect(await getAttribute($tabs[0], 'aria-selected')).toBe('true')
      expect(await getAttribute($panels[0], 'class')).not.toContain(
        'nhsuk-tabs__panel--hidden'
      )
    })
  })

  describe('when rendered on a small device', () => {
    it('falls back to making the all tab panels visible', async () => {
      await page.setViewport({
        width: 320,
        height: 480
      })

      await initExample('default')

      expect(await isVisible($panels[0])).toBe(true)
    })
  })

  describe('Error handling', () => {
    it('can throw a SupportError if appropriate', () => {
      return expect(
        initExample('default', {
          beforeInitialisation() {
            document.body.classList.remove('nhsuk-frontend-supported')
          }
        })
      ).rejects.toMatchObject({
        cause: {
          name: 'SupportError',
          message:
            'NHS.UK frontend initialised without `<body class="nhsuk-frontend-supported">` from template `<script>` snippet'
        }
      })
    })

    it('throws when initialised twice', () => {
      return expect(
        initExample('default', {
          async afterInitialisation($root) {
            const { Tabs } = await import('nhsuk-frontend')
            new Tabs($root)
          }
        })
      ).rejects.toMatchObject({
        name: 'InitError',
        message: 'nhsuk-tabs: Root element (`$root`) already initialised'
      })
    })

    it('throws when $root is not set', () => {
      return expect(
        initExample('default', {
          beforeInitialisation($root) {
            $root.remove()
          }
        })
      ).rejects.toMatchObject({
        cause: {
          name: 'ElementError',
          message: 'nhsuk-tabs: Root element (`$root`) not found'
        }
      })
    })

    it('throws when there are no tabs', () => {
      return expect(
        initExample('default', {
          beforeInitialisation($root, { selector }) {
            $root.querySelectorAll(selector).forEach((item) => item.remove())
          },
          context: {
            selector: 'a.nhsuk-tabs__tab'
          }
        })
      ).rejects.toMatchObject({
        cause: {
          name: 'ElementError',
          message: 'nhsuk-tabs: Links (`<a class="nhsuk-tabs__tab">`) not found'
        }
      })
    })

    it('throws when the tab list is missing', () => {
      return expect(
        initExample('default', {
          beforeInitialisation($root, { selector }) {
            $root
              .querySelector(selector)
              ?.setAttribute('class', 'nhsuk-tabs__typo')
          },
          context: {
            selector: '.nhsuk-tabs__list'
          }
        })
      ).rejects.toMatchObject({
        cause: {
          name: 'ElementError',
          message:
            'nhsuk-tabs: List (`<ul class="nhsuk-tabs__list">`) not found'
        }
      })
    })

    it('throws when there the tab list is empty', () => {
      return expect(
        initExample('default', {
          beforeInitialisation($root, { selector, className }) {
            $root
              .querySelectorAll(selector)
              .forEach((item) => item.setAttribute('class', className))
          },
          context: {
            selector: '.nhsuk-tabs__list-item',
            className: 'nhsuk-tabs__list-typo'
          }
        })
      ).rejects.toMatchObject({
        cause: {
          name: 'ElementError',
          message:
            'nhsuk-tabs: List items (`<li class="nhsuk-tabs__list-item">`) not found'
        }
      })
    })
  })
})

/**
 * @import { BrowserRenderOptions } from '@nhsuk/frontend-helpers/puppeteer.mjs'
 * @import { ElementHandle } from 'puppeteer'
 */
