import { join } from 'node:path'

import { configure } from '../../../nhsuk-frontend/src/nhsuk/lib/nunjucks/environment.mjs'

const env = configure(join(process.cwd(), 'packages/nhsuk-frontend-review/src'))

env.addFilter('highlight', (value) => value)

function renderExample(name) {
  const template = document.createElement('template')
  template.innerHTML = env.render(`examples/${name}.njk`, { baseUrl: '/' })
  return template.content
}

describe('example page grids', () => {
  it.each([
    'all-buttons',
    'all-icons',
    'all-links',
    'all-tags',
    'button-group',
    'code-blocks',
    'components/dynamic-type',
    'components/in-details',
    'components/index',
    'components/inset',
    'expander-alongside-card',
    'expander-group',
    'grid',
    'scrolling-tables',
    'small-form-controls',
    'task-list-multiple-sections',
    'translated',
    'typography'
  ])('nests reading-width wrappers in full-width grids on %s', (name) => {
    const example = renderExample(name)
    const wrappers = example.querySelectorAll('main .nhsuk-u-reading-width')

    expect(wrappers.length).toBeGreaterThan(0)
    for (const wrapper of wrappers) {
      expect(wrapper.parentElement).toHaveClass('nhsuk-grid-column-full')
      expect(wrapper.parentElement.parentElement).toHaveClass('nhsuk-grid-row')
    }
  })

  it.each([
    'card-group',
    'full-page/conditions/anaphylaxis',
    'full-page/conditions/index',
    'full-page/health-a-to-z',
    'full-page/medicines/aspirin',
    'full-page/medicines/index'
  ])('nests the reading-width heading in a full-width grid on %s', (name) => {
    const example = renderExample(name)
    const heading = example.querySelector('main h1')
    const readingWidth = heading.closest('.nhsuk-u-reading-width')

    expect(readingWidth.parentElement).toHaveClass('nhsuk-grid-column-full')
    expect(readingWidth.parentElement.parentElement).toHaveClass(
      'nhsuk-grid-row'
    )
  })

  it('keeps scrolling tables full width alongside their reading-width headings', () => {
    const example = renderExample('scrolling-tables')
    const introduction = [...example.querySelectorAll('h2')].find((heading) =>
      heading.textContent.includes('Childhood vaccination coverage')
    )
    const introductionColumn = introduction.closest('.nhsuk-grid-column-full')

    expect(introduction.closest('.nhsuk-u-reading-width').parentElement).toBe(
      introductionColumn
    )
    expect(introductionColumn.parentElement).toHaveClass('nhsuk-grid-row')
    expect(introductionColumn.querySelector('hr')).not.toBeNull()

    for (const id of [
      'vaccination-coverage-pneumococcal',
      'vaccination-coverage-pneumococcal-reverse'
    ]) {
      const table = example.querySelector(`#${id}`)
      const column = table.closest('.nhsuk-grid-column-full')

      expect(column).toHaveClass('nhsuk-u-margin-bottom-7')
      expect(column.parentElement).toHaveClass('nhsuk-grid-row')
      expect(column.querySelector('.nhsuk-u-reading-width h3')).not.toBeNull()
      expect(table.closest('.nhsuk-u-reading-width')).toBeNull()
    }
  })
})
