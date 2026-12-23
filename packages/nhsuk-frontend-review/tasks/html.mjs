import { join, parse } from 'node:path'

import * as config from '@nhsuk/frontend-config'
import { components, files } from '@nhsuk/frontend-lib'
import { task } from '@nhsuk/frontend-tasks'
import { HtmlValidate, formatterFactory } from 'html-validate'
import { nunjucks } from 'nhsuk-frontend/lib'
import * as filters from 'nhsuk-frontend/lib/nunjucks/filters/index.mjs'
import * as globals from 'nhsuk-frontend/lib/nunjucks/globals/index.mjs'
import PluginError from 'plugin-error'

import validatorConfig from '../.htmlvalidate.mjs'

const { configure, renderTemplate } = nunjucks
const { HEROKU_BRANCH, HEROKU_PR_NUMBER, NODE_ENV } = process.env

// Configure HTML validator
const validator = new HtmlValidate(validatorConfig)
const formatter = formatterFactory('codeframe')

/**
 * Render review app Nunjucks into HTML
 */
export const compile = task.name('html:render', async () => {
  const destPath = join(config.paths.app, 'dist')

  // Find all Nunjucks views (excluding layouts)
  const paths = files.getListing('**/*.njk', {
    cwd: join(config.paths.app, 'src'),
    ignore: ['**/layouts/**', '**/partials/**']
  })

  // Review app Nunjucks environment
  const env = configure([
    join(config.paths.app, 'src'),
    join(config.paths.pkg, 'dist')
  ])

  // Add Nunjucks filters
  for (const [key, filter] of Object.entries(filters)) {
    env.addFilter(key, filter)
  }

  // Add Nunjucks globals
  for (const [key, global] of Object.entries(globals)) {
    env.addGlobal(key, global)
  }

  // Review app Nunjucks context
  const context = {
    assetPath: `/nhsuk-frontend/assets`,
    baseUrl: '/nhsuk-frontend/',

    // Identify Heroku branch previews, pull requests or local development
    environmentName:
      HEROKU_BRANCH || HEROKU_PR_NUMBER
        ? HEROKU_PR_NUMBER
          ? 'Review'
          : 'Preview'
        : NODE_ENV === 'production'
          ? 'Preview'
          : 'Development',

    // Link to GitHub pull request when available
    gitHub: HEROKU_PR_NUMBER
      ? {
          text: `pull request #${HEROKU_PR_NUMBER}`,
          href: `https://github.com/nhsuk/nhsuk-frontend/pull/${HEROKU_PR_NUMBER}`
        }
      : {
          html: `<code class="nhsuk-code--inline">${HEROKU_BRANCH ?? 'main'}</code> branch`,
          href: `https://github.com/nhsuk/nhsuk-frontend/commits/${HEROKU_BRANCH ?? 'main'}`
        },

    serviceName: 'NHS.UK frontend',
    version: config.version,

    // Get all component fixtures
    components: components
      .getNames()
      .map(components.getFixtures)
      .filter((data) => data.fixtures.length)
  }

  // Render components
  for (const data of context.components) {
    const { name, component, fixtures } = data

    const componentPath = `components/${component}`

    // Render component listing
    const templateHtml = renderTemplate('layouts/listing.njk', {
      context: { ...context, ...data, pageHeading: name },
      env
    })

    // Write component listing to disk
    await files.write(join(componentPath, 'index.html'), {
      destPath,
      output: { contents: templateHtml }
    })

    // Render component examples
    for (const fixture of fixtures) {
      const { html, options } = fixture

      // Suffix with description, e.g. 'with hint, small'
      const exampleName = `${fixture.name}${fixture.description ? `, ${fixture.description}` : ''}`
      const exampleHtml = `{% raw %}${html}{% endraw %}`

      // Render component example into layout
      const templateHtml = renderTemplate('layouts/preview.njk', {
        blocks: { example: exampleHtml },
        context: { ...context, pageHeading: `${name} ${exampleName}`, options },
        env
      })

      // Write component example to disk
      await files.write(
        join(componentPath, filters.slugify(exampleName), 'index.html'),
        { destPath, output: { contents: templateHtml } }
      )
    }
  }

  // Render pages on disk
  for (const path of paths) {
    const { name, dir } = parse(path)

    const outputPath = join(
      name === 'index' ? dir : `${dir}/${name}`,
      'index.html'
    )

    // Render page
    const templateHtml = renderTemplate(path, { context, env })

    // Write page to disk
    await files.write(outputPath, {
      destPath,
      output: { contents: templateHtml }
    })
  }
})

/**
 * Validate review app HTML output
 */
export const validate = task.name('html:validate', async () => {
  const paths = files.getListing('dist/**/*.html', {
    cwd: config.paths.app,
    ignore: ['**/docs/sassdoc/**']
  })

  // HTML validation
  const report = await validator.validateMultipleFiles(paths)

  // Throw on HTML validation errors
  if (!report.valid) {
    throw new PluginError('validateHTML', formatter(report.results))
  }
})
