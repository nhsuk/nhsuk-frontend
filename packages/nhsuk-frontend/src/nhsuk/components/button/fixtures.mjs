import { macros } from "#lib"

/**
 * Nunjucks macro option variants
 *
 * @satisfies {MacroExample[]}
 */
export const variants = [
  {
    // Regular variant
  },
  {
    description: "small",
    context: {
      small: true
    },
    screenshot: false
  }
]

/**
 * Nunjucks macro option examples
 *
 * @satisfies {{ [example: string]: MacroExample }}
 */
const fixtures = {
  "default": {
    context: {
      text: "Save and continue"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "disabled": {
    context: {
      text: "Disabled button",
      disabled: true
    },
    screenshot: true,
    variants
  },
  "as a link": {
    context: {
      text: "Link button",
      href: "#"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "as a link opens in a new tab": {
    context: {
      text: "Link button",
      href: "#",
      openInNewTab: true
    }
  },
  'as a link opens in a new tab (with "target" attribute)': {
    context: {
      text: "Link button",
      href: "#",
      openInNewTab: true,
      attributes: {
        target: "_blank"
      }
    }
  },
  'as a link opens in a new tab (with "rel" attribute)': {
    context: {
      text: "Link button",
      href: "#",
      openInNewTab: true,
      attributes: {
        rel: "noopener"
      }
    }
  },
  'as a link opens in a new tab (with "target" and "rel" attributes)': {
    context: {
      text: "Link button",
      href: "#",
      openInNewTab: true,
      attributes: {
        target: "_blank",
        rel: "noopener"
      }
    }
  },
  "with custom class": {
    context: {
      text: "Link as a button",
      className: "nhsuk-link"
    }
  },
  "with small class": {
    context: {
      text: "Save and continue",
      classes: "nhsuk-button--small"
    }
  },
  "with small class overriding small option": {
    context: {
      text: "Save and continue",
      classes: "nhsuk-button--small",
      small: true
    }
  },
  "without class": {
    context: {
      text: "Default button",
      className: false
    }
  },
  "with icon": {
    context: {
      text: "Increase",
      icon: "plus"
    },
    variants
  },
  "with icon only": {
    context: {
      ariaLabel: "Increase",
      icon: "plus"
    },
    variants
  },
  "with icon HTML": {
    context: {
      text: "Increase",
      icon: {
        html: macros.render("icon", {
          context: "plus"
        })
      }
    },
    variants
  },
  "with icon HTML only": {
    context: {
      ariaLabel: "Increase",
      icon: {
        html: macros.render("icon", {
          context: "plus"
        })
      }
    },
    variants
  },
  "with icon at start": {
    context: {
      text: "Previous",
      icon: {
        name: "arrow-left",
        placement: "start"
      }
    },
    variants
  },
  "with icon at start and visually hidden text": {
    context: {
      text: "Previous",
      visuallyHiddenText: "Important",
      icon: {
        name: "arrow-left",
        placement: "start"
      }
    },
    variants
  },
  "with icon at end": {
    context: {
      text: "Next",
      icon: {
        name: "arrow-right",
        placement: "end"
      }
    },
    variants
  },
  "with double click prevented": {
    context: {
      text: "Save and continue",
      preventDoubleClick: true
    }
  },
  "with double click not prevented": {
    context: {
      text: "Save and continue",
      preventDoubleClick: false
    }
  },
  "with visually hidden text": {
    context: {
      text: "Update",
      visuallyHiddenText: "Important"
    }
  },
  "with value": {
    context: {
      text: "Update",
      name: "id",
      value: "1234"
    }
  },
  "login": {
    context: {
      text: "Continue",
      variant: "login"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "login disabled": {
    context: {
      text: "Continue",
      variant: "login",
      disabled: true
    },
    screenshot: true,
    variants
  },
  "login as a link": {
    context: {
      text: "Continue",
      variant: "login",
      href: "#"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "login with icon at start": {
    context: {
      text: "Previous",
      variant: "login",
      icon: {
        name: "arrow-left",
        placement: "start"
      }
    },
    variants
  },
  "login with icon at end": {
    context: {
      text: "Next",
      variant: "login",
      icon: {
        name: "arrow-right",
        placement: "end"
      }
    },
    variants
  },
  "login class overriding variant option": {
    context: {
      text: "Continue",
      variant: "brand",
      classes: "nhsuk-button--login"
    }
  },
  "reverse": {
    context: {
      text: "Log out",
      variant: "reverse"
    },
    options: {
      layout: "background-blue"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "reverse disabled": {
    context: {
      text: "Log out",
      variant: "reverse",
      disabled: true
    },
    options: {
      layout: "background-blue"
    },
    screenshot: true,
    variants
  },
  "reverse as a link": {
    context: {
      text: "Log out",
      variant: "reverse",
      href: "#"
    },
    options: {
      layout: "background-blue"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "reverse with icon at start": {
    context: {
      text: "Previous",
      variant: "reverse",
      icon: {
        name: "arrow-left",
        placement: "start"
      }
    },
    options: {
      layout: "background-blue"
    },
    variants
  },
  "reverse with icon at end": {
    context: {
      text: "Next",
      variant: "reverse",
      icon: {
        name: "arrow-right",
        placement: "end"
      }
    },
    options: {
      layout: "background-blue"
    },
    variants
  },
  "reverse class overriding variant option": {
    context: {
      text: "Continue",
      variant: "brand",
      classes: "nhsuk-button--reverse"
    },
    options: {
      layout: "background-blue"
    }
  },
  "secondary": {
    context: {
      text: "Find my location",
      variant: "secondary"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "secondary disabled": {
    context: {
      text: "Find my location",
      variant: "secondary",
      disabled: true
    },
    screenshot: true,
    variants
  },
  "secondary as a link": {
    context: {
      text: "Find my location",
      variant: "secondary",
      href: "#"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "secondary with icon at start": {
    context: {
      text: "Previous",
      variant: "secondary",
      icon: {
        name: "arrow-left",
        placement: "start"
      }
    },
    variants
  },
  "secondary with icon at end": {
    context: {
      text: "Next",
      variant: "secondary",
      icon: {
        name: "arrow-right",
        placement: "end"
      }
    },
    variants
  },
  "secondary class overriding variant option": {
    context: {
      text: "Continue",
      variant: "brand",
      classes: "nhsuk-button--secondary"
    }
  },
  "secondary, solid background": {
    context: {
      text: "Find my location",
      variant: "secondary-solid"
    },
    options: {
      layout: "background-grey"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "secondary, solid background disabled": {
    context: {
      text: "Find my location",
      variant: "secondary-solid",
      disabled: true
    },
    options: {
      layout: "background-grey"
    },
    screenshot: true,
    variants
  },
  "secondary, solid background as a link": {
    context: {
      text: "Find my location",
      variant: "secondary-solid",
      href: "#"
    },
    options: {
      layout: "background-grey"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "secondary, solid background with icon at start": {
    context: {
      text: "Previous",
      variant: "secondary-solid",
      icon: {
        name: "arrow-left",
        placement: "start"
      }
    },
    options: {
      layout: "background-grey"
    },
    variants
  },
  "secondary, solid background with icon at end": {
    context: {
      text: "Next",
      variant: "secondary-solid",
      icon: {
        name: "arrow-right",
        placement: "end"
      }
    },
    options: {
      layout: "background-grey"
    },
    variants
  },
  "secondary, solid background class overriding variant option": {
    context: {
      text: "Continue",
      variant: "brand",
      classes: "nhsuk-button--secondary-solid"
    },
    options: {
      layout: "background-grey"
    }
  },
  "warning": {
    context: {
      text: "Yes, delete this vaccine",
      variant: "warning"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "warning disabled": {
    context: {
      text: "Yes, delete this vaccine",
      variant: "warning",
      disabled: true
    },
    screenshot: true,
    variants
  },
  "warning as a link": {
    context: {
      text: "Yes, delete this vaccine",
      variant: "warning",
      href: "#"
    },
    screenshot: {
      states: ["focus", "hover", "active"],
      selector: ".nhsuk-button"
    },
    variants
  },
  "warning with icon at start": {
    context: {
      text: "Previous",
      variant: "warning",
      icon: {
        name: "arrow-left",
        placement: "start"
      }
    },
    variants
  },
  "warning with icon at end": {
    context: {
      text: "Next",
      variant: "warning",
      icon: {
        name: "arrow-right",
        placement: "end"
      }
    },
    variants
  },
  "warning class overriding variant option": {
    context: {
      text: "Continue",
      variant: "brand",
      classes: "nhsuk-button--warning"
    }
  },
  "example reverse search button, small": {
    context: {
      text: "Search",
      variant: "reverse",
      small: true
    },
    options: {
      hidden: true
    }
  },
  "example reverse save button, small": {
    context: {
      text: "Save",
      variant: "reverse",
      small: true
    },
    options: {
      hidden: true
    }
  },
  "example secondary search button, small": {
    context: {
      text: "Search",
      variant: "secondary",
      small: true
    },
    options: {
      hidden: true
    }
  },
  "example secondary save button, small": {
    context: {
      text: "Save",
      variant: "secondary",
      small: true
    },
    options: {
      hidden: true
    }
  }
}

/**
 * Nunjucks macro option examples
 * (with typed keys)
 *
 * @type {Record<keyof typeof fixtures, MacroExample>}
 */
export const examples = fixtures

/**
 * @import { MacroExample } from '#lib'
 */
