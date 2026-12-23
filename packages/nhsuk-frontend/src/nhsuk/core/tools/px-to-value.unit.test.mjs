import { outdent } from 'outdent'
import { compileStringAsync } from 'sass-embedded'

describe('@function nhsuk-value', () => {
  it.each(
    [
      {
        value: '0',
        expected: {
          '%': '0',
          'em': '0',
          'pt': '0',
          'px': '0',
          'rem': '0'
        }
      },
      {
        value: '-0',
        expected: {
          '%': '0',
          'em': '0',
          'pt': '0',
          'px': '0',
          'rem': '0'
        }
      },
      {
        value: '0em',
        expected: {
          '%': '0',
          'em': '0',
          'pt': '0',
          'px': '0',
          'rem': '0'
        }
      },
      {
        value: '0rem',
        expected: {
          '%': '0',
          'em': '0',
          'pt': '0',
          'px': '0',
          'rem': '0'
        }
      },
      {
        value: '-0em',
        expected: {
          '%': '0',
          'em': '0',
          'pt': '0',
          'px': '0',
          'rem': '0'
        }
      },
      {
        value: '-0rem',
        expected: {
          '%': '0',
          'em': '0',
          'pt': '0',
          'px': '0',
          'rem': '0'
        }
      },
      {
        value: '0.5',
        expected: {
          '%': '0.5%',
          'em': '0.03125em',
          'pt': '0.375pt',
          'px': '0.5px',
          'rem': '0.03125rem'
        }
      },
      {
        value: '-0.5',
        expected: {
          '%': '-0.5%',
          'em': '-0.03125em',
          'pt': '-0.375pt',
          'px': '-0.5px',
          'rem': '-0.03125rem'
        }
      },
      {
        value: '-2',
        expected: {
          '%': '-2%',
          'em': '-0.125em',
          'pt': '-1.5pt',
          'px': '-2px',
          'rem': '-0.125rem'
        }
      },
      {
        value: '-2em',
        expected: {
          '%': '-32%',
          'em': '-2em',
          'pt': '-24pt',
          'px': '-32px',
          'rem': '-2rem'
        }
      },
      {
        value: '-2rem',
        expected: {
          '%': '-32%',
          'em': '-2em',
          'pt': '-24pt',
          'px': '-32px',
          'rem': '-2rem'
        }
      },
      {
        value: '2em',
        expected: {
          '%': '32%',
          'em': '2em',
          'pt': '24pt',
          'px': '32px',
          'rem': '2rem'
        }
      },
      {
        value: '2rem',
        expected: {
          '%': '32%',
          'em': '2em',
          'pt': '24pt',
          'px': '32px',
          'rem': '2rem'
        }
      },
      {
        value: '32',
        expected: {
          '%': '32%',
          'em': '2em',
          'pt': '24pt',
          'px': '32px',
          'rem': '2rem'
        }
      },
      {
        value: '32px',
        expected: {
          '%': '32%',
          'em': '2em',
          'pt': '24pt',
          'px': '32px',
          'rem': '2rem'
        }
      },
      {
        value: '24pt',
        expected: {
          '%': '32%',
          'em': '2em',
          'pt': '24pt',
          'px': '32px',
          'rem': '2rem'
        }
      },
      {
        value: '1in',
        expected: {
          '%': '96%',
          'em': '6em',
          'pt': '72pt',
          'px': '96px',
          'rem': '6rem'
        }
      },
      {
        value: '50%',
        expected: {
          '%': '50%',
          'em': '3.125em',
          'pt': '37.5pt',
          'px': '50px',
          'rem': '3.125rem'
        }
      }
    ].flatMap(({ value, expected }) => {
      return Object.entries(expected).map(([unit, expected]) => ({
        value,
        unit,
        expected
      }))
    })
  )('converts value: $value into $unit', async ({ value, unit, expected }) => {
    const sass = outdent`
      @use "core/tools/px-to-value" as *;

      .foo {
        width: nhsuk-value(${value}, ${unit});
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

  it.each(
    [
      {
        value: '2rem',
        adjustment: '8px',
        expected: {
          '%': 'calc(32% + 8px)',
          'em': 'calc(2em + 8px)',
          'pt': '30pt',
          'px': '40px',
          'rem': 'calc(2rem + 8px)'
        }
      },
      {
        value: '2rem',
        adjustment: '1rem',
        expected: {
          '%': 'calc(32% + 1rem)',
          'em': 'calc(2em + 1rem)',
          'pt': 'calc(24pt + 1rem)',
          'px': 'calc(32px + 1rem)',
          'rem': '3rem'
        }
      },
      {
        value: '32px',
        adjustment: '8px',
        expected: {
          '%': 'calc(32% + 8px)',
          'em': 'calc(2em + 8px)',
          'pt': '30pt',
          'px': '40px',
          'rem': 'calc(2rem + 8px)'
        }
      },
      {
        value: '32px',
        adjustment: '1rem',
        expected: {
          '%': 'calc(32% + 1rem)',
          'em': 'calc(2em + 1rem)',
          'pt': 'calc(24pt + 1rem)',
          'px': 'calc(32px + 1rem)',
          'rem': '3rem'
        }
      }
    ].flatMap(({ value, adjustment, expected }) => {
      return Object.entries(expected).map(([unit, expected]) => ({
        value,
        unit,
        adjustment,
        expected
      }))
    })
  )(
    'converts value: $value into $unit with $adjustment adjustment',
    async ({ value, unit, adjustment, expected }) => {
      const sass = outdent`
      @use "core/tools/px-to-value" as *;

      .foo {
        width: nhsuk-value(${value}, ${unit}, ${adjustment});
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
      value: '0',
      expected: '0'
    },
    {
      value: '-0',
      expected: '0'
    },
    {
      value: '0rem',
      expected: '0'
    },
    {
      value: '0em',
      expected: '0'
    },
    {
      value: '-0rem',
      expected: '0'
    },
    {
      value: '-0em',
      expected: '0'
    },
    {
      value: '0.5',
      expected: '0.5px'
    },
    {
      value: '-0.5',
      expected: '-0.5px'
    },
    {
      value: '-2',
      expected: '-2px'
    },
    {
      value: '-2em',
      expected: '-2em'
    },
    {
      value: '-2rem',
      expected: '-2rem'
    },
    {
      value: '2em',
      expected: '2em'
    },
    {
      value: '2rem',
      expected: '2rem'
    },
    {
      value: '32',
      expected: '32px'
    },
    {
      value: '32px',
      expected: '32px'
    },
    {
      value: '24pt',
      expected: '24pt'
    },
    {
      value: '1in',
      expected: '1in'
    },
    {
      value: '50%',
      expected: '50%'
    }
  ])('returns value: $value with null unit', async ({ value, expected }) => {
    const sass = outdent`
      @use "core/tools/px-to-value" as *;

      .foo {
        width: nhsuk-value(${value}, null);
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
      value: '20',
      unit: 'ml',
      error: 'Unknown unit `ml`'
    },
    {
      value: '20px',
      unit: 'ml',
      error: 'Unknown unit `ml`'
    },
    {
      value: '20px',
      unit: 'vw',
      error: 'Unknown unit `vw`'
    },
    {
      value: '20ml',
      unit: 'px',
      error: 'Unknown unit `ml`'
    },
    {
      value: '20vw',
      unit: 'px',
      error: 'Unknown unit `vw`'
    },
    {
      value: '0vw',
      unit: 'px',
      error: 'Unknown unit `vw`'
    },
    {
      value: '0',
      unit: 'vw',
      error: 'Unknown unit `vw`'
    },
    {
      value: '""',
      unit: 'px',
      error: 'Expected a number (integer), but got a string'
    },
    {
      value: 'null',
      unit: 'px',
      error: 'Expected a number (integer), but got a null'
    },
    {
      value: 'false',
      unit: 'px',
      error: 'Expected a number (integer), but got a bool'
    }
  ])(
    'throws an error converting value: $value into $unit',
    async ({ value, unit, error }) => {
      const sass = outdent`
        @use "core/tools/px-to-value" as *;

        .foo {
          width: nhsuk-value(${value}, ${unit});
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).rejects.toThrow(error)
    }
  )
})
