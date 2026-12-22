import { join } from 'node:path'

import { components, files } from '@nhsuk/frontend-lib'
import { render } from 'nhsuk-frontend/src/nhsuk/lib/components.mjs'

/**
 * Component data cache
 *
 * @type {ComponentData[] | undefined}
 */
let list

/**
 * Generate fixtures.json from component data
 *
 * @param {Pick<FileOptions, 'destPath'>} options - Asset options
 */
export async function generateFixtures({ destPath }) {
  list ??= await Promise.all(components.getNames().map(components.load))

  // Loop component names
  const fixtures = list.map(async (data) => {
    const fixture = generateFixture(data)

    // Add fixtures as JSON (formatted)
    const contents = JSON.stringify(fixture, undefined, 2)

    // Write fixtures.json to destination
    await files.write('fixtures.json', {
      destPath: join(destPath, data.component),
      output: { contents }
    })
  })

  if (!fixtures.length) {
    throw new Error('No fixtures to write')
  }

  await Promise.all(fixtures)
}

/**
 * Generate macro-options.json from component data
 *
 * @param {Pick<FileOptions, 'destPath'>} options - Asset options
 */
export async function generateMacroOptions({ destPath }) {
  list ??= await Promise.all(components.getNames().map(components.load))

  // Loop component names
  const macroOptions = list.map(async (data) => {
    const { component, params } = data

    // Add macro options as JSON (formatted)
    const options = components.getMacroOptions(params)
    const contents = JSON.stringify(options, undefined, 2)

    // Write macro-options.json to destination
    await files.write('macro-options.json', {
      destPath: join(destPath, component),
      output: { contents }
    })
  })

  if (!macroOptions.length) {
    throw new Error('No macro options to write')
  }

  await Promise.all(macroOptions)
}

/**
 * Component fixtures to JSON
 *
 * @param {ComponentData} data - Component data
 * @returns {MacroExampleFixtures} Macro example fixture
 */
export function generateFixture(data) {
  const { name, component, examples } = data

  const collator = new Intl.Collator('en', {
    numeric: true,
    sensitivity: 'base'
  })

  /**
   * Loop examples and generate fixtures
   *
   * @type {MacroExampleFixture[]}
   */
  const fixtures = Object.entries(examples)
    .flatMap(([exampleName, example]) => {
      const { variants = [] } = example

      // Duplicate examples for each variant
      const examples = variants.length
        ? variants.map((variant) => components.mergeExample(example, variant))
        : [example]

      // Prepare example fixtures for JSON output
      return examples.map((example) => ({
        name: exampleName,
        description: example.description,
        context: example.context,
        callBlock: example.callBlock,
        screenshot: example.screenshot ?? false,
        options: example.options ?? {},
        html: render(component, example)
      }))
    })

    // Name default variants by description
    // e.g. 'blue' not 'blue default'
    .map(({ name, description, ...fixture }) => {
      const isDefault = name === 'default' && !!description

      return {
        name: isDefault ? description : name,
        description: isDefault ? undefined : description,
        ...fixture
      }
    })

    // Sort examples by name and description, default at top
    .sort((fixtureA, fixtureB) => {
      let nameA = `${fixtureA.description ?? ''} ${fixtureA.name}`.trim()
      let nameB = `${fixtureB.description ?? ''} ${fixtureB.name}`.trim()

      for (const [find, replace] of /** @type {const} */ ([
        // Sort without punctuation
        [/\p{P}/gu, ''],

        // Sort default and disabled to top
        ['default', '!!!A'],
        ['disabled', '!!!B'],

        // Sort 'as a' variations to end
        [/^as a/, 'ZZZ']
      ])) {
        nameA = nameA.replace(find, replace)
        nameB = nameB.replace(find, replace)
      }

      return collator.compare(nameA, nameB)
    })

  return {
    name,
    component,
    fixtures
  }
}

/**
 * @import { ComponentData } from '@nhsuk/frontend-lib/components.mjs'
 * @import { FileOptions } from '@nhsuk/frontend-lib/files.mjs'
 * @import { MacroExampleFixture, MacroExampleFixtures } from 'nhsuk-frontend/src/nhsuk/lib/index.mjs'
 */
