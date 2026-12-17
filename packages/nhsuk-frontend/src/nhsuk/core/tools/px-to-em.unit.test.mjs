import { outdent } from 'outdent'
import { compileStringAsync } from 'sass-embedded'

describe('@function nhsuk-em', () => {
  it.each([
    {
      value: '0',
      expected: '0'
    },
    {
      value: '-0',
      expected: '0'
    },
    {
      value: '0em',
      expected: '0'
    },
    {
      value: '0rem',
      expected: '0'
    },
    {
      value: '-0em',
      expected: '0'
    },
    {
      value: '-0rem',
      expected: '0'
    },
    {
      value: '0.5',
      expected: '0.03125em'
    },
    {
      value: '-0.5',
      expected: '-0.03125em'
    },
    {
      value: '-2',
      expected: '-0.125em'
    },
    {
      value: '-2em',
      expected: '-2em'
    },
    {
      value: '-2rem',
      expected: '-2em'
    },
    {
      value: '2em',
      expected: '2em'
    },
    {
      value: '2rem',
      expected: '2em'
    },
    {
      value: '32',
      expected: '2em'
    },
    {
      value: '32px',
      expected: '2em'
    },
    {
      value: '24pt',
      expected: '2em'
    }
  ])('converts value: $value into ems', async ({ value, expected }) => {
    const sass = outdent`
      @use "core/tools/px-to-em" as *;

      .foo {
        width: nhsuk-em(${value});
      }
    `

    const results = compileStringAsync(sass, {
      loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
    })

    await expect(results).resolves.toMatchObject({
      css: outdent`
        .foo {
          width: ${expected};
        }
      `
    })
  })

  it.each([
    {
      value: '-2',
      context: '32px',
      expected: '-0.0625em'
    },
    {
      value: '-2em',
      context: '32px',
      expected: '-1em'
    },
    {
      value: '-2rem',
      context: '32px',
      expected: '-1em'
    },
    {
      value: '2em',
      context: '32px',
      expected: '1em'
    },
    {
      value: '2rem',
      context: '32px',
      expected: '1em'
    },
    {
      value: '32',
      context: '32px',
      expected: '1em'
    },
    {
      value: '32px',
      context: '32px',
      expected: '1em'
    },
    {
      value: '24pt',
      context: '32px',
      expected: '1em'
    }
  ])(
    'converts value: $value into ems with context font size',
    async ({ value, context, expected }) => {
      const sass = outdent`
        @use "core/tools/px-to-em" as *;

        .foo {
          width: nhsuk-em(${value}, ${context});
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
          .foo {
            width: ${expected};
          }
        `
      })
    }
  )

  it.each([
    {
      value: '20ml',
      error: 'Unknown unit `ml`'
    },
    {
      value: '20vw',
      error: 'Unknown unit `vw`'
    }
  ])(
    'throws an error converting value: $value into ems',
    async ({ value, error }) => {
      const sass = outdent`
        @use "core/tools/px-to-em" as *;

        .foo {
          width: nhsuk-em(${value});
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).rejects.toThrow(error)
    }
  )
})
