const { getComponentURL } = require('@nhsuk/frontend-helpers/puppeteer.mjs')
const { components, screenshots } = require('@nhsuk/frontend-lib')

const { HEADLESS } = process.env

/**
 * Component example scenarios
 *
 * @type {MacroScenario[]}
 */
const scenarios = components.getNames().flatMap((component) => {
  const { name, fixtures } = components.getFixtures(component)

  return fixtures.flatMap((fixture) => {
    if (!fixture.screenshot) {
      return []
    }

    // Suffix with description, e.g. 'with hint, small'
    const example = `${fixture.name}${fixture.description ? `, ${fixture.description}` : ''}`
    const label = example === 'default' ? name : `${name} ${example}`

    // Set scenario label with review app URL
    const { href: url } = getComponentURL(component, fixture)

    /**
     * Default scenario
     *
     * @type {MacroScenario}
     */
    const scenario = { label, url }

    // Return simple scenario
    if (fixture.screenshot === true) {
      return [scenario]
    }

    // Build custom scenarios
    return [fixture.screenshot].flat().flatMap((screenshot, index) => {
      scenario.viewports = screenshots.getViewports(screenshot.viewports)

      if (!screenshot.states || !screenshot.selector) {
        return [scenario]
      }

      // Start with the default scenario for the first screenshot only,
      // to prevent it being duplicated for the next screenshot config
      const listStates = !index ? [scenario] : []

      // Add custom scenario for each state (e.g. 'hover', 'focus')
      return listStates.concat(
        screenshot.states.map((state) => ({
          ...scenario,

          label: screenshot.name
            ? `${label} (${state} ${screenshot.name})` // e.g. 'Header (hover logo)'
            : `${label} (${state})`, // e.g. 'Back link as a button (hover)'

          // Add 'hoverSelector', 'focusSelector' etc
          [`${state}Selector`]: screenshot.selector
        }))
      )
    })
  })
})

/**
 * @type {PlaywrightEngineConfig}
 */
module.exports = {
  asyncCaptureLimit: HEADLESS === 'false' ? 1 : 6,
  engine: 'playwright',
  engineOptions: {
    args: [
      '--disable-skia-graphite',
      '--disable-skia-runtime-opts',
      '--font-render-hinting=medium',
      '--force-device-scale-factor=1'
    ],
    browser: 'chromium',

    // Reduce navigation timeout from 30s to 5s
    gotoParameters: {
      waitTimeout: 5000,
      waitUntil: 'load'
    },

    // Allow headless mode switching using `HEADLESS=false`
    headless: HEADLESS !== 'false'
  },
  fileNameTemplate: '{scenarioLabel}_{viewportLabel}',
  onBeforeScript: 'playwright/onBefore.js',
  onReadyScript: 'playwright/onReady.js',
  paths: {
    bitmaps_reference: 'tests/backstop/bitmaps_reference',
    bitmaps_test: 'tests/backstop/bitmaps_test',
    ci_report: 'tests/backstop/ci_report',
    engine_scripts: 'tests/backstop/engine_scripts',
    html_report: 'tests/backstop/html_report'
  },
  readySelector: 'body.nhsuk-frontend-supported',
  report: ['browser'],
  resembleOutputOptions: {
    ignoreAntialiasing: true
  },
  scenarioDefaults: {
    removeSelectors: [
      '#preview-breadcrumb',
      '#preview-disclaimer',
      '#preview-heading'
    ]
  },
  scenarios,
  viewports: screenshots.getViewports(['mobile', 'desktop'])
}

/**
 * @import { PlaywrightEngineConfig } from 'backstopjs'
 * @import { MacroScenario } from 'nhsuk-frontend/lib'
 */
