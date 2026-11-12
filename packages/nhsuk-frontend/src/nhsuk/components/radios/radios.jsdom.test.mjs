import { fireEvent, within } from '@testing-library/dom'
import { outdent } from 'outdent'

import { components } from '#lib'

import { examples } from './fixtures.mjs'
import { Radios } from './radios.mjs'

describe('Radios', () => {
  /** @type {HTMLElement} */
  let $root

  /** @type {HTMLElement[]} */
  let $conditionals

  /** @type {HTMLElement[]} */
  let $inputs

  beforeEach(() => {
    document.body.innerHTML = outdent`
      <form method="post" novalidate>
        ${components.render('radios', examples['with conditional content'])}
      </form>
    `

    $root = /** @type {HTMLElement} */ (
      document.querySelector(`[data-module="${Radios.moduleName}"]`)
    )

    $conditionals = /** @type {HTMLElement[]} */ ([
      ...$root.querySelectorAll('.nhsuk-radios__conditional')
    ])

    const $input1 = within($root).getByRole('radio', {
      name: 'Email'
    })

    const $input2 = within($root).getByRole('radio', {
      name: 'Phone'
    })

    const $input3 = within($root).getByRole('radio', {
      name: 'Text message'
    })

    const $input4 = within($root).getByRole('radio', {
      name: 'Paper letter'
    })

    $inputs = [$input1, $input2, $input3, $input4]

    jest.spyOn($root, 'addEventListener')
  })

  describe('Initialisation via class', () => {
    it('should add event listeners', () => {
      new Radios($root)

      expect($root.addEventListener).toHaveBeenCalledWith(
        'click',
        expect.any(Function)
      )
    })

    it('should not throw with $root element', () => {
      expect(() => new Radios($root)).not.toThrow()
    })

    it('should throw with unsupported browser', () => {
      document.body.classList.remove('nhsuk-frontend-supported')

      expect(() => new Radios($root)).toThrow(
        'NHS.UK frontend initialised without `<body class="nhsuk-frontend-supported">` from template `<script>` snippet'
      )
    })

    it('should throw with missing $root element', () => {
      // @ts-expect-error Parameter '$root' not provided
      expect(() => new Radios()).toThrow(
        `${Radios.moduleName}: Root element (\`$root\`) not found`
      )
    })

    it('should throw with wrong $root element type', () => {
      const $svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')

      expect(() => new Radios($svg)).toThrow(
        `${Radios.moduleName}: Root element (\`$root\`) is not of type HTMLElement`
      )
    })

    it('should throw with missing conditional content', () => {
      $conditionals[0].remove()

      expect(() => new Radios($root)).toThrow(
        `${Radios.moduleName}: Conditional reveal (\`id="${$conditionals[0].id}"\`) not found`
      )
    })

    it('should throw with missing radios', () => {
      for (const $input of $inputs) {
        $input.remove()
      }

      expect(() => new Radios($root)).toThrow(
        `${Radios.moduleName}: Form inputs (\`<input type="radio">\`) not found`
      )
    })

    it('should not throw with missing radio `data-aria-controls` attribute', () => {
      for (const $input of $inputs) {
        $input.removeAttribute('data-aria-controls')
      }

      expect(() => new Radios($root)).not.toThrow()
    })

    it('should throw when initialised twice', () => {
      expect(() => {
        new Radios($root)
        new Radios($root)
      }).toThrow(
        `${Radios.moduleName}: Root element (\`$root\`) already initialised`
      )
    })
  })

  describe('Conditional content', () => {
    it('should be hidden by default', () => {
      new Radios($root)

      for (const $input of $inputs) {
        const index = $inputs.indexOf($input)
        const $conditional = $conditionals.at(index)

        // Conditional content hidden
        expect($input).toHaveAttribute('aria-expanded', 'false')
        expect($conditional).toHaveClass('nhsuk-radios__conditional--hidden')
      }
    })

    it('should be visible when input is checked', () => {
      new Radios($root)

      for (const $input of $inputs) {
        const index = $inputs.indexOf($input)
        const $conditional = $conditionals.at(index)

        $input.click()

        // Conditional content visible
        expect($input).toHaveAttribute('aria-expanded', 'true')
        expect($conditional).not.toHaveClass(
          'nhsuk-radios__conditional--hidden'
        )
      }
    })

    it('should be visible when input is pre-checked (deferred initialisation)', () => {
      const $input = $inputs[0]
      const $conditional = $conditionals[0]

      // Pre-check the first input
      $input.click()

      // Conditional content not visible
      expect($input).not.toHaveAttribute('aria-expanded', 'true')
      expect($conditional).toHaveClass('nhsuk-radios__conditional--hidden')

      window.addEventListener('pageshow', () => new Radios($root))
      fireEvent.pageShow(window)

      // Conditional content visible
      expect($input).toHaveAttribute('aria-expanded', 'true')
      expect($conditional).not.toHaveClass('nhsuk-radios__conditional--hidden')
    })

    it('should be hidden when other input is checked', () => {
      new Radios($root)

      for (const $input of $inputs) {
        const index = $inputs.indexOf($input)

        const $conditional = $conditionals.at(index)
        const $conditionalOther = $conditionals.at(index - 1)
        const $inputOther = $inputs.at(index - 1)

        $input.click()
        $inputOther?.click()

        // Conditional content hidden for input
        expect($input).toHaveAttribute('aria-expanded', 'false')
        expect($conditional).toHaveClass('nhsuk-radios__conditional--hidden')

        // Conditional content visible for other input
        expect($inputOther).toHaveAttribute('aria-expanded', 'true')
        expect($conditionalOther).not.toHaveClass(
          'nhsuk-radios__conditional--hidden'
        )
      }
    })
  })
})
