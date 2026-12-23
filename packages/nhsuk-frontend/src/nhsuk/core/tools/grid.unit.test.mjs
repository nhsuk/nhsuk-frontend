import { outdent } from 'outdent'
import { compileStringAsync, sassNull } from 'sass-embedded'

describe('Grid system', () => {
  const sassModules = outdent`
    @use "core/tools/grid" as *;
  `

  /** @type {Logger} */
  let logger = {}

  beforeEach(() => {
    // Create a mock warn function that we can use to override the native @warn
    // function, that we can make assertions about post-render.
    logger.warn = jest.fn().mockReturnValue(sassNull)
  })

  describe('@function nhsuk-grid-width', () => {
    it('outputs the specified key value from the map of widths', async () => {
      const sass = outdent`
        ${sassModules}

        .foo {
          width: nhsuk-grid-width(one-quarter);
          max-width: nhsuk-grid-width(three-quarters, $adjustment: - 200px);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(
        outdent`
          .foo {
            width: 25%;
            max-width: calc(75% - 200px);
          }
        `
      )
    })

    it('outputs a custom numeric value', async () => {
      const sass = outdent`
        ${sassModules}

        .app-side-bar {
          @include nhsuk-grid-column(200px);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(
        outdent`
          .app-side-bar {
            box-sizing: border-box;
            width: 100%;
            padding: 0 16px;
          }
          @media (min-width: 48.0625em) {
            .app-side-bar {
              width: 200px;
              float: left;
            }
          }
        `
      )
    })

    it('outputs a custom percentage value', async () => {
      const sass = outdent`
        ${sassModules}

        .app-side-bar {
          @include nhsuk-grid-column(50%);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(
        outdent`
          .app-side-bar {
            box-sizing: border-box;
            width: 100%;
            padding: 0 16px;
          }
          @media (min-width: 48.0625em) {
            .app-side-bar {
              width: 50%;
              float: left;
            }
          }
        `
      )
    })

    it('throws an error that the specified key does not exist in the map of widths', async () => {
      const sass = outdent`
        ${sassModules}

        $value: nhsuk-grid-width(seven-fifths);
      `

      const results = compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      await expect(results).rejects.toThrow('Unknown grid width `seven-fifths`')
    })
  })

  describe('@mixin nhsuk-grid-column', () => {
    it('outputs the CSS required for a column in the grid', async () => {
      const sass = outdent`
        ${sassModules}

        .nhsuk-grid-column-full {
          @include nhsuk-grid-column;
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(outdent`
        .nhsuk-grid-column-full {
          box-sizing: border-box;
          width: 100%;
          padding: 0 16px;
        }
        @media (min-width: 48.0625em) {
          .nhsuk-grid-column-full {
            width: 100%;
            float: left;
          }
        }
      `)
    })

    it('allows different widths to be specified using $width', async () => {
      const sass = outdent`
        ${sassModules}

        .nhsuk-grid-column-two-thirds {
          @include nhsuk-grid-column(two-thirds);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(outdent`
        .nhsuk-grid-column-two-thirds {
          box-sizing: border-box;
          width: 100%;
          padding: 0 16px;
        }
        @media (min-width: 48.0625em) {
          .nhsuk-grid-column-two-thirds {
            width: 66.6666666667%;
            float: left;
          }
        }
      `)
    })

    it('allows predefined breakpoints to be specified using $from', async () => {
      const sass = outdent`
        ${sassModules}

        .nhsuk-grid-column-one-quarter-from-desktop {
          @include nhsuk-grid-column(one-quarter, $from: desktop);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(outdent`
        .nhsuk-grid-column-one-quarter-from-desktop {
          box-sizing: border-box;
          width: 100%;
          padding: 0 16px;
        }
        @media (min-width: 48.0625em) {
          .nhsuk-grid-column-one-quarter-from-desktop {
            width: 25%;
            float: left;
          }
        }
      `)
    })

    it('allows optional breakpoint to be removed using $from: null', async () => {
      const sass = outdent`
        ${sassModules}

        .app-grid-column-one-half {
          @include nhsuk-grid-column(one-half, $from: null);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(outdent`
        .app-grid-column-one-half {
          box-sizing: border-box;
          padding: 0 16px;
          width: 50%;
          float: left;
        }
      `)
    })

    it('outputs a warning if a predefined breakpoints is specified using $at', async () => {
      const sass = outdent`
        ${sassModules}

        .nhsuk-grid-column-one-quarter-at-desktop {
          @include nhsuk-grid-column(one-quarter, $at: desktop);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(outdent`
        .nhsuk-grid-column-one-quarter-at-desktop {
          box-sizing: border-box;
          width: 100%;
          padding: 0 16px;
        }
        @media (min-width: 48.0625em) {
          .nhsuk-grid-column-one-quarter-at-desktop {
            width: 25%;
            float: left;
          }
        }
      `)

      expect(logger.warn).toHaveBeenCalledWith(
        'nhsuk-grid-column `$at` parameter is deprecated. Use `$from` instead. To silence this warning, update $nhsuk-suppressed-warnings with key: "nhsuk-grid-column-at"',
        expect.anything()
      )
    })

    it('allows custom breakpoints to be specified using $from', async () => {
      const sass = outdent`
        ${sassModules}

        .nhsuk-grid-column-one-quarter-from-500px {
          @include nhsuk-grid-column(one-quarter, $from: 500px);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(outdent`
        .nhsuk-grid-column-one-quarter-from-500px {
          box-sizing: border-box;
          width: 100%;
          padding: 0 16px;
        }
        @media (min-width: 31.25em) {
          .nhsuk-grid-column-one-quarter-from-500px {
            width: 25%;
            float: left;
          }
        }
      `)
    })

    it('allows custom adjustments to be specified using $adjustment', async () => {
      const sass = outdent`
        ${sassModules}

        .app-side-bar {
          @include nhsuk-grid-column(200px);
        }

        .app-main-content {
          @include nhsuk-grid-column(full, $adjustment: - 200px)
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(outdent`
        .app-side-bar {
          box-sizing: border-box;
          width: 100%;
          padding: 0 16px;
        }
        @media (min-width: 48.0625em) {
          .app-side-bar {
            width: 200px;
            float: left;
          }
        }

        .app-main-content {
          box-sizing: border-box;
          width: 100%;
          padding: 0 16px;
        }
        @media (min-width: 48.0625em) {
          .app-main-content {
            width: calc(100% - 200px);
            float: left;
          }
        }
      `)
    })

    it('allows columns to float right using $float: right', async () => {
      const sass = outdent`
        ${sassModules}

        .nhsuk-grid-column-one-half-right {
          @include nhsuk-grid-column(one-half, $float: right);
        }
      `

      const results = await compileStringAsync(sass, {
        loadPaths: ['packages/nhsuk-frontend/src/nhsuk'],
        logger
      })

      expect(results.css).toBe(outdent`
        .nhsuk-grid-column-one-half-right {
          box-sizing: border-box;
          width: 100%;
          padding: 0 16px;
        }
        @media (min-width: 48.0625em) {
          .nhsuk-grid-column-one-half-right {
            width: 50%;
            float: right;
          }
        }
      `)
    })
  })
})

/**
 * @import { Logger } from 'sass-embedded'
 */
