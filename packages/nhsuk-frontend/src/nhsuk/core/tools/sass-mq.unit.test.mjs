import { outdent } from 'outdent'
import { compileStringAsync } from 'sass-embedded'

const sassModules = outdent`
  @use "core/tools/sass-mq" as *;
`

const sassBootstrap = outdent`
  @use "core/settings/breakpoints" as * with (
    $nhsuk-breakpoints: (
      mobile: 110px,
      tablet: 220px,
      desktop: 330px,
      large-desktop: 440px
    )
  );

  ${sassModules}
`

describe('@function nhsuk-breakpoint-value', () => {
  it.each([
    {
      value: '20rem',
      expected: '20rem'
    },
    {
      value: '20em',
      expected: '20em'
    },
    {
      value: '20px',
      expected: '20px'
    },
    {
      value: '20',
      expected: '20px'
    }
  ])('returns value for numeric input: $value', async ({ value, expected }) => {
    const sass = outdent`
      ${sassBootstrap}

      .foo {
        width: nhsuk-breakpoint-value(${value});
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
      value: '20rem',
      adjustment: '32px',
      expected: 'calc(20rem + 32px)'
    },
    {
      value: '20em',
      adjustment: '32px',
      expected: 'calc(20em + 32px)'
    },
    {
      value: '20px',
      adjustment: '32px',
      expected: '52px'
    },
    {
      value: '20',
      adjustment: '32px',
      expected: '52px'
    }
  ])(
    'returns value for numeric input: $value with $adjustment adjustment',
    async ({ value, adjustment, expected }) => {
      const sass = outdent`
      ${sassBootstrap}

      .foo {
        width: nhsuk-breakpoint-value(${value}, $adjustment: ${adjustment});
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
      value: 'mobile',
      expected: '110px'
    },
    {
      value: 'tablet',
      expected: '220px'
    },
    {
      value: 'desktop',
      expected: '330px'
    },
    {
      value: 'large-desktop',
      expected: '440px'
    }
  ])(
    'returns value for predefined breakpoint: $value',
    async ({ value, expected }) => {
      const sass = outdent`
        ${sassBootstrap}

        .foo {
          width: nhsuk-breakpoint-value(${value});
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
      value: 'mobile',
      adjustment: '32px',
      expected: '142px'
    },
    {
      value: 'tablet',
      adjustment: '32px',
      expected: '252px'
    },
    {
      value: 'desktop',
      adjustment: '32px',
      expected: '362px'
    },
    {
      value: 'large-desktop',
      adjustment: '32px',
      expected: '472px'
    }
  ])(
    'returns value for predefined breakpoint: $value with $adjustment adjustment',
    async ({ value, adjustment, expected }) => {
      const sass = outdent`
        ${sassBootstrap}

        .foo {
          width: nhsuk-breakpoint-value(${value}, $adjustment: ${adjustment});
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

  it('throws an error if an invalid breakpoint is used', async () => {
    const sass = outdent`
      ${sassBootstrap}

      .foo {
        width: nhsuk-breakpoint-value(ultra-desktop);
      }
    `

    const results = compileStringAsync(sass, {
      loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
    })

    await expect(results).rejects.toThrow(
      'Error: "Unknown breakpoint `ultra-desktop`"'
    )
  })
})

describe('@function nhsuk-from-breakpoint', () => {
  it.each([
    {
      value: '20em',
      expected: '20em'
    },
    {
      value: '20px',
      expected: '1.25em'
    },
    {
      value: '20',
      expected: '1.25em'
    },
    {
      value: '20rem',
      expected: '20rem'
    }
  ])(
    'allows you to target min-width using a numeric value: $value',
    async ({ value, expected }) => {
      const sass = outdent`
        ${sassBootstrap}

        .foo {
          @media #{nhsuk-from-breakpoint(${value})} {
            color: red;
          }
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
        @media (min-width: ${expected}) {
          .foo {
            color: red;
          }
        }
      `
      })
    }
  )

  it.each([
    {
      value: 'mobile',
      expected: '6.875em'
    },
    {
      value: 'tablet',
      expected: '13.75em'
    },
    {
      value: 'desktop',
      expected: '20.625em'
    },
    {
      value: 'large-desktop',
      expected: '27.5em'
    }
  ])(
    'allows you to target min-width using a predefined breakpoint $value',
    async ({ value, expected }) => {
      const sass = outdent`
        ${sassBootstrap}

        .foo {
          @media #{nhsuk-from-breakpoint(${value})} {
            color: red;
          }
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
          @media (min-width: ${expected}) {
            .foo {
              color: red;
            }
          }
        `
      })
    }
  )

  it.each([
    {
      value: 'mobile',
      adjustment: '32px',
      expected: '8.875em'
    },
    {
      value: 'tablet',
      adjustment: '32px',
      expected: '15.75em'
    },
    {
      value: 'desktop',
      adjustment: '32px',
      expected: '22.625em'
    },
    {
      value: 'large-desktop',
      adjustment: '32px',
      expected: '29.5em'
    }
  ])(
    'allows you to target min-width using a predefined breakpoint $value with $adjustment adjustment',
    async ({ value, adjustment, expected }) => {
      const sass = outdent`
        ${sassBootstrap}

        .foo {
          @media #{nhsuk-from-breakpoint(${value}, $adjustment: ${adjustment})} {
            color: red;
          }
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
          @media (min-width: ${expected}) {
            .foo {
              color: red;
            }
          }
        `
      })
    }
  )
})

describe('@function nhsuk-until-breakpoint', () => {
  it.each([
    {
      value: '20em',
      expected: '20em'
    },
    {
      value: '20px',
      expected: '1.25em'
    },
    {
      value: '20',
      expected: '1.25em'
    },
    {
      value: '20rem',
      expected: '20rem'
    }
  ])(
    'allows you to target max-width using a numeric value: $value',
    async ({ value, expected }) => {
      const sass = outdent`
      ${sassBootstrap}

      .foo {
        @media #{nhsuk-until-breakpoint(${value})} {
          color: red;
        }
      }
    `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
        @media (max-width: ${expected}) {
          .foo {
            color: red;
          }
        }
      `
      })
    }
  )

  it.each([
    {
      value: 'mobile',
      expected: '6.865em'
    },
    {
      value: 'tablet',
      expected: '13.74em'
    },
    {
      value: 'desktop',
      expected: '20.615em'
    },
    {
      value: 'large-desktop',
      expected: '27.49em'
    }
  ])(
    'allows you to target max-width using a predefined breakpoint $value',
    async ({ value, expected }) => {
      const sass = outdent`
        ${sassBootstrap}

        .foo {
          @media #{nhsuk-until-breakpoint(${value})} {
            color: red;
          }
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
          @media (max-width: ${expected}) {
            .foo {
              color: red;
            }
          }
        `
      })
    }
  )

  it.each([
    {
      value: 'mobile',
      adjustment: '32px',
      expected: '8.865em'
    },
    {
      value: 'tablet',
      adjustment: '32px',
      expected: '15.74em'
    },
    {
      value: 'desktop',
      adjustment: '32px',
      expected: '22.615em'
    },
    {
      value: 'large-desktop',
      adjustment: '32px',
      expected: '29.49em'
    }
  ])(
    'allows you to target max-width using a predefined breakpoint $value with $adjustment adjustment',
    async ({ value, adjustment, expected }) => {
      const sass = outdent`
        ${sassBootstrap}

        .foo {
          @media #{nhsuk-until-breakpoint(${value}, $adjustment: ${adjustment})} {
            color: red;
          }
        }
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
          @media (max-width: ${expected}) {
            .foo {
              color: red;
            }
          }
        `
      })
    }
  )
})

describe('@mixin nhsuk-media-query', () => {
  it.each([
    {
      value: '20em',
      expected: '20em'
    },
    {
      value: '20px',
      expected: '1.25em'
    },
    {
      value: '20',
      expected: '1.25em'
    },
    {
      value: '20rem',
      expected: '20rem'
    }
  ])(
    'allows you to target min-width using a numeric value: $value',
    async ({ value, expected }) => {
      const sass = outdent`
      ${sassModules}

      .foo {
        @include nhsuk-media-query($from: ${value}) {
          color: red;
        }
      }
    `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
        @media (min-width: ${expected}) {
          .foo {
            color: red;
          }
        }
      `
      })
    }
  )

  it('allows you to target min-width using a predefined breakpoint', async () => {
    const sass = outdent`
      ${sassBootstrap}

      .foo {
        @media #{nhsuk-from-breakpoint(mobile)} {
          color: red;
        }
      }
    `

    const results = compileStringAsync(sass, {
      loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
    })

    await expect(results).resolves.toMatchObject({
      css: outdent`
        @media (min-width: 6.875em) {
          .foo {
            color: red;
          }
        }
      `
    })
  })

  it.each([
    {
      value: '20em',
      expected: '20em'
    },
    {
      value: '20px',
      expected: '1.25em'
    },
    {
      value: '20',
      expected: '1.25em'
    },
    {
      value: '20rem',
      expected: '20rem'
    }
  ])(
    'allows you to target max-width using a numeric value: $value',
    async ({ value, expected }) => {
      const sass = outdent`
      ${sassModules}

      .foo {
        @include nhsuk-media-query($until: ${value}) {
          color: red;
        }
      }
    `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
        @media (max-width: ${expected}) {
          .foo {
            color: red;
          }
        }
      `
      })
    }
  )

  it('allows you to target max-width using a predefined breakpoint', async () => {
    const sass = outdent`
      ${sassBootstrap}

      .foo {
        @include nhsuk-media-query($until: desktop) {
          color: red;
        }
      }
    `

    const results = compileStringAsync(sass, {
      loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
    })

    await expect(results).resolves.toMatchObject({
      css: outdent`
        @media (max-width: 20.615em) {
          .foo {
            color: red;
          }
        }
      `
    })
  })

  it.each([
    {
      min: '20em',
      max: '40em',
      expectedMin: '20em',
      expectedMax: '40em'
    },
    {
      min: '20px',
      max: '40px',
      expectedMin: '1.25em',
      expectedMax: '2.5em'
    },
    {
      min: '20',
      max: '40',
      expectedMin: '1.25em',
      expectedMax: '2.5em'
    },
    {
      min: '20rem',
      max: '30rem',
      expectedMin: '20rem',
      expectedMax: '30rem'
    }
  ])(
    'allows you to target combined min-width and max-width using numeric values: ($min, $max)',
    async ({ min, max, expectedMin, expectedMax }) => {
      const sass = outdent`
      ${sassModules}

      .foo {
        @include nhsuk-media-query($from: ${min}, $until: ${max}) {
          color: red;
        }
      }
    `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
      })

      await expect(results).resolves.toMatchObject({
        css: outdent`
        @media (min-width: ${expectedMin}) and (max-width: ${expectedMax}) {
          .foo {
            color: red;
          }
        }
      `
      })
    }
  )

  it('allows you to target combined min-width and max-width using predefined breakpoints', async () => {
    const sass = outdent`
      ${sassBootstrap}

      .foo {
        @include nhsuk-media-query($from: mobile, $until: tablet) {
          color: red;
        }
      }
    `

    const results = compileStringAsync(sass, {
      loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
    })

    await expect(results).resolves.toMatchObject({
      css: outdent`
        @media (min-width: 6.875em) and (max-width: 13.74em) {
          .foo {
            color: red;
          }
        }
      `
    })
  })

  it('allows you to target using custom directives', async () => {
    const sass = outdent`
      ${sassModules}

      .foo {
        @include nhsuk-media-query($until: 40em, $and: '(orientation: landscape)') {
          color: red;
        }
      }
    `

    const results = compileStringAsync(sass, {
      loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
    })

    await expect(results).resolves.toMatchObject({
      css: outdent`
        @media (max-width: 40em) and (orientation: landscape) {
          .foo {
            color: red;
          }
        }
      `
    })
  })

  it('allows you to target particular media types', async () => {
    const sass = outdent`
      ${sassModules}

      .foo {
        @include nhsuk-media-query($until: 40em, $media-type: 'aural') {
          color: red;
        }
      }
    `

    const results = compileStringAsync(sass, {
      loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
    })

    await expect(results).resolves.toMatchObject({
      css: outdent`
        @media aural and (max-width: 40em) {
          .foo {
            color: red;
          }
        }
      `
    })
  })

  it('throws an error if an invalid breakpoint is used', async () => {
    const sass = outdent`
      ${sassModules}

      .foo {
        @include nhsuk-media-query($until: ultra-desktop) {
          color: red;
        }
      }
    `

    const results = compileStringAsync(sass, {
      loadPaths: ['packages/nhsuk-frontend/src/nhsuk']
    })

    await expect(results).rejects.toThrow(
      'Error: "Unknown breakpoint `ultra-desktop`"'
    )
  })
})
