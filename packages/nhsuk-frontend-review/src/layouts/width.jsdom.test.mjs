import { join } from 'node:path'

import { nunjucks } from 'nhsuk-frontend/lib'

const env = nunjucks.configure(
  join(process.cwd(), 'packages/nhsuk-frontend-review/src')
)

env.addFilter('slugify', (value) => value)
env.addFilter('highlight', (value) => value)
env.addGlobal('uniqueHTML', (html) => html)
env.addGlobal('getComponentMacro', () => '')

describe.each(['listing', 'preview'])('%s example width', (layout) => {
  function renderExample(width) {
    const options = { width }
    const html = '<div id="example-marker">Example</div>'
    const context = {
      name: 'Example',
      component: 'example',
      options,
      fixtures: [{ name: 'default', html, options }]
    }

    const template = document.createElement('template')
    template.innerHTML = nunjucks.renderTemplate(`layouts/${layout}.njk`, {
      env,
      context,
      blocks: { example: html }
    })

    return template.content.querySelector('#example-marker')
  }

  it('uses reading width without a grid row by default', () => {
    const example = renderExample()

    expect(example.parentElement).toHaveClass('nhsuk-u-reading-width')
    expect(example.closest('.nhsuk-grid-row')).toBeNull()
  })

  it.each([
    ['one-quarter', ['nhsuk-grid-column-one-quarter']],
    [
      ['one-half', 'full-from-desktop'],
      ['nhsuk-grid-column-one-half', 'nhsuk-grid-column-full-from-desktop']
    ]
  ])('uses grid columns for width %s', (width, classes) => {
    const example = renderExample(width)

    expect(example.parentElement).toHaveClass(...classes)
    expect(example.parentElement.parentElement).toHaveClass('nhsuk-grid-row')
  })

  it('renders outside the width container when width is false', () => {
    const example = renderExample(false)

    expect(example.closest('.nhsuk-u-reading-width')).toBeNull()
    expect(example.closest('.nhsuk-grid-row')).toBeNull()
  })
})
