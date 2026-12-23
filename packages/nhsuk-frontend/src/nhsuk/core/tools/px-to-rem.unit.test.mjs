import { outdent } from 'outdent'
import { compileStringAsync } from 'sass-embedded'

describe('@function nhsuk-rem', () => {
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
      expected: '0.03125rem'
    },
    {
      value: '-0.5',
      expected: '-0.03125rem'
    },
    {
      value: '-2',
      expected: '-0.125rem'
    },
    {
      value: '-2em',
      expected: '-2rem'
    },
    {
      value: '-2rem',
      expected: '-2rem'
    },
    {
      value: '2em',
      expected: '2rem'
    },
    {
      value: '2rem',
      expected: '2rem'
    },
    {
      value: '32',
      expected: '2rem'
    },
    {
      value: '32px',
      expected: '2rem'
    },
    {
      value: '24pt',
      expected: '2rem'
    }
  ])('converts value: $value into rems', async ({ value, expected }) => {
    const sass = outdent`
      @use "core/tools/px-to-rem" as *;

      .foo {
        width: nhsuk-rem(${value});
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
      value: '20ml',
      error: 'Unknown unit `ml`'
    },
    {
      value: '20vw',
      error: 'Unknown unit `vw`'
    }
  ])(
    'throws an error converting value: $value into rems',
    async ({ value, error }) => {
      const sass = outdent`
        @use "core/tools/px-to-rem" as *;

        .foo {
          width: nhsuk-rem(${value});
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).rejects.toThrow(error)
    }
  )
})
