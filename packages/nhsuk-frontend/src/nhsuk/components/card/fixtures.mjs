import { outdent } from "outdent"

import { components } from "#lib"

import { examples as imageExamples } from "../images/fixtures.mjs"
import { examples as summaryListExamples } from "../summary-list/fixtures.mjs"

/**
 * Nunjucks macro option examples
 *
 * @satisfies {{ [example: string]: MacroExample }}
 */
const fixtures = {
  "default": {
    context: {
      heading: {
        text: "If you need help now, but it's not an emergency"
      },
      description: {
        html: '<p class="nhsuk-card__description">Go to <a href="#">NHS 111 online</a> or <a href="#">call 111</a>.</p>'
      }
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "heading": {
    context: {
      heading: {
        text: "If you need help now, but it's not an emergency"
      },
      description: {
        html: '<p class="nhsuk-card__description">Go to <a href="#">NHS 111 online</a> or <a href="#">call 111</a>.</p>'
      }
    },
    variants: [
      {
        description: "with size S",
        context: {
          heading: {
            size: "s"
          }
        }
      },
      {
        description: "with size M",
        context: {
          heading: {
            size: "m"
          }
        }
      },
      {
        description: "with size L",
        context: {
          heading: {
            size: "l"
          }
        }
      },
      {
        description: "with size XL",
        context: {
          heading: {
            size: "xl"
          }
        }
      },
      {
        description: "with id attribute on",
        context: {
          heading: {
            id: "custom-id"
          }
        },
        options: {
          hidden: true
        }
      }
    ]
  },
  "without heading": {
    context: {
      description:
        "A quick guide for people who have care and support needs and their carers"
    }
  },
  "with heading link": {
    context: {
      heading: {
        text: "Introduction to care and support",
        href: "#",
        size: "m",
        level: 3
      },
      description:
        "A quick guide for people who have care and support needs and their carers"
    }
  },
  "with heading link opens in a new tab": {
    context: {
      heading: {
        text: "Introduction to care and support",
        href: "#",
        size: "m",
        level: 3,
        openInNewTab: true
      },
      description:
        "A quick guide for people who have care and support needs and their carers"
    }
  },
  "with description HTML": {
    context: {
      heading: {
        text: "Help from NHS 111",
        level: 3
      },
      description: {
        html: outdent`
          <p class="nhsuk-body">If you're worried about a symptom and not sure what help you need, NHS 111 can tell you what to do next.</p>
          <p class="nhsuk-body">Go to <a href="#">111.nhs.uk</a> or <a href="#">call 111</a>.</p>
          <p class="nhsuk-body">For a life-threatening emergency call 999.</p>
        `
      }
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "with description HTML via call block": {
    context: {
      heading: {
        text: "Help from NHS 111",
        level: 3
      }
    },
    callBlock: outdent`
      <p class="nhsuk-body">If you're worried about a symptom and not sure what help you need, NHS 111 can tell you what to do next.</p>
      <p class="nhsuk-body">Go to <a href="#">111.nhs.uk</a> or <a href="#">call 111</a>.</p>
      <p class="nhsuk-body">For a life-threatening emergency call 999.</p>
    `
  },
  "with form fields": {
    context: {
      heading: {
        text: "Regional Manager",
        caption: "Edit role",
        level: 3
      },
      description: {
        html: outdent`
          ${components.render("input", {
            context: {
              label: {
                text: "Name",
                size: "s"
              },
              name: "name",
              value: "Karen Francis",
              autocomplete: "name",
              spellcheck: false,
              width: 10
            }
          })}
          ${components.render("input", {
            context: {
              label: {
                text: "Email address",
                size: "s"
              },
              type: "email",
              name: "email",
              value: "karen.francis@example.com",
              autocomplete: "email",
              spellcheck: false,
              width: 20
            }
          })}
          ${components.render("date-input", {
            context: {
              fieldset: {
                legend: {
                  text: "Date of birth",
                  size: "s"
                }
              },
              hint: "For example, 31 3 1980",
              name: "dob",
              day: {
                value: "15",
                autocomplete: "bday-day"
              },
              month: {
                value: "3",
                autocomplete: "bday-month"
              },
              year: {
                value: "1984",
                autocomplete: "bday-year"
              }
            }
          })}
          ${components.render("character-count", {
            context: {
              label: {
                text: "Address",
                size: "s"
              },
              width: 30,
              maxlength: 350,
              threshold: 75,
              name: "address",
              value: outdent`
                73 Roman Rd
                Leeds
                LS2 5ZN
              `
            }
          })}
          ${components.render("radios", {
            context: {
              fieldset: {
                legend: {
                  text: "Region",
                  size: "s"
                }
              },
              inline: true,
              small: true,
              name: "region",
              value: "east",
              items: [
                {
                  value: "east",
                  text: "East"
                },
                {
                  value: "west",
                  text: "West"
                }
              ]
            }
          })}
          ${components.render("button", {
            context: {
              text: "Save role"
            }
          })}
        `
      }
    }
  },
  "with summary list": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    },
    screenshot: {
      viewports: ["mobile", "tablet"]
    }
  },
  "with summary lists": {
    context: {
      heading: {
        text: "Regional Managers",
        level: 3
      },
      description: {
        html: outdent`
          <h4 class="nhsuk-heading-s nhsuk-u-margin-bottom-1">East</h4>
          ${components.render(
            "summary-list",
            summaryListExamples["example person: Karen Francis"]
          )}
          <h4 class="nhsuk-heading-s nhsuk-u-margin-bottom-1">West</h4>
          ${components.render(
            "summary-list",
            summaryListExamples["example person: Sarah Philips (no border)"]
          )}
        `
      }
    },
    screenshot: {
      viewports: ["mobile", "tablet"]
    }
  },
  "with summary list and button": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      description: {
        html: outdent`
          ${components.render(
            "summary-list",
            summaryListExamples["example person: Karen Francis"]
          )}
          ${components.render("button", {
            context: {
              text: "Add role",
              variant: "secondary"
            }
          })}
        `
      }
    },
    screenshot: {
      viewports: ["mobile", "tablet"]
    }
  },
  "with summary list and action": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: {
        items: [
          {
            text: "Delete",
            href: "#/delete"
          }
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and action as a button": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: {
        items: [
          {
            type: "submit",
            text: "Delete"
          }
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and action opens in a new tab": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: {
        items: [
          {
            text: "Delete",
            href: "#/delete",
            openInNewTab: true
          }
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and actions": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: {
        items: [
          {
            text: "Delete",
            href: "#/delete"
          },
          {
            text: "Withdraw",
            href: "#/withdraw"
          }
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and actions array": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: [
        {
          text: "Delete",
          href: "#/delete"
        },
        {
          text: "Withdraw",
          href: "#/withdraw"
        }
      ],
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and actions as buttons": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: {
        items: [
          {
            type: "submit",
            text: "Delete"
          },
          {
            type: "submit",
            text: "Withdraw"
          }
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and actions, without heading": {
    context: {
      actions: {
        items: [
          {
            text: "Delete",
            visuallyHiddenText: "(Karen Francis)",
            href: "#/delete"
          },
          {
            text: "Withdraw",
            visuallyHiddenText: "(Karen Francis)",
            href: "#/withdraw"
          }
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and actions (empty items)": {
    context: {
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: {
        items: [
          {
            text: "Delete",
            href: "#/delete"
          },
          false
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and heading link": {
    context: {
      heading: {
        text: "Regional Manager",
        href: "#",
        level: 3
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "with summary list and heading link opens in a new tab": {
    context: {
      heading: {
        text: "Regional Manager",
        href: "#",
        level: 3,
        openInNewTab: true
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "secondary without heading": {
    context: {
      variant: "secondary",
      description: {
        text: "A quick guide for people who have care and support needs and their carers"
      }
    }
  },
  "secondary with heading link": {
    context: {
      heading: {
        text: "Introduction to care and support",
        href: "#",
        size: "m",
        level: 3
      },
      description: {
        text: "A quick guide for people who have care and support needs and their carers"
      },
      variant: "secondary"
    }
  },
  "secondary with heading link opens in a new tab": {
    context: {
      heading: {
        text: "Introduction to care and support",
        href: "#",
        size: "m",
        level: 3,
        openInNewTab: true
      },
      description: {
        text: "A quick guide for people who have care and support needs and their carers"
      },
      variant: "secondary"
    }
  },
  "secondary with heading link and description HTML": {
    context: {
      heading: {
        text: "Why we are reinvesting in the NHS Prototype kit",
        classes: "nhsuk-u-font-size-22 nhsuk-u-margin-bottom-2",
        href: "#"
      },
      description: {
        html: outdent`
          <p class="nhsuk-body-s nhsuk-u-margin-bottom-2">21 July 2025</p>
          <p class="nhsuk-card__description">Frankie and Mike explain why we revived the NHS prototype kit, the benefits of prototyping in code and how digital teams in the NHS can get started using it.</p>
        `
      },
      variant: "secondary"
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "secondary with description HTML": {
    context: {
      variant: "secondary",
      heading: {
        text: "Help from NHS 111",
        level: 3
      },
      description: {
        html: outdent`
          <p class="nhsuk-body">If you're worried about a symptom and not sure what help you need, NHS 111 can tell you what to do next.</p>
          <p class="nhsuk-body">Go to <a href="#">111.nhs.uk</a> or <a href="#">call 111</a>.</p>
          <p class="nhsuk-body">For a life-threatening emergency call 999.</p>
        `
      }
    }
  },
  "secondary with summary list": {
    context: {
      variant: "secondary",
      heading: {
        text: "Regional Manager",
        level: 3
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "secondary with summary lists": {
    context: {
      variant: "secondary",
      heading: {
        text: "Regional Managers",
        level: 3
      },
      description: {
        html: outdent`
          <h4 class="nhsuk-heading-s nhsuk-u-margin-bottom-1">East</h4>
          ${components.render(
            "summary-list",
            summaryListExamples["example person: Karen Francis"]
          )}
          <h4 class="nhsuk-heading-s nhsuk-u-margin-bottom-1">West</h4>
          ${components.render(
            "summary-list",
            summaryListExamples["example person: Sarah Philips (no border)"]
          )}
        `
      }
    }
  },
  "secondary with summary list and button": {
    context: {
      variant: "secondary",
      heading: {
        text: "Regional Manager",
        level: 3
      },
      description: {
        html: outdent`
          ${components.render(
            "summary-list",
            summaryListExamples["example person: Karen Francis"]
          )}
          ${components.render("button", {
            context: {
              text: "Add role",
              variant: "secondary"
            }
          })}
        `
      }
    }
  },
  "secondary with summary list and actions": {
    context: {
      variant: "secondary",
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: {
        items: [
          {
            text: "Delete",
            href: "#/delete"
          },
          {
            text: "Withdraw",
            href: "#/withdraw"
          }
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "secondary with summary list and actions, without heading": {
    context: {
      variant: "secondary",
      actions: {
        items: [
          {
            text: "Delete",
            visuallyHiddenText: "(Karen Francis)",
            href: "#/delete"
          },
          {
            text: "Withdraw",
            visuallyHiddenText: "(Karen Francis)",
            href: "#/withdraw"
          }
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "secondary with summary list and actions (empty items)": {
    context: {
      variant: "secondary",
      heading: {
        text: "Regional Manager",
        level: 3
      },
      actions: {
        items: [
          {
            text: "Delete",
            href: "#/delete"
          },
          false
        ]
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      }
    }
  },
  "secondary with summary list and heading link": {
    context: {
      heading: {
        text: "Regional Manager",
        href: "#",
        level: 3
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      },
      variant: "secondary"
    }
  },
  "secondary with summary list and heading link opens in a new tab": {
    context: {
      heading: {
        text: "Regional Manager",
        href: "#",
        level: 3,
        openInNewTab: true
      },
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      },
      variant: "secondary"
    }
  },
  "non-urgent (blue)": {
    context: {
      heading: {
        text: "Speak to a GP if:",
        level: 3
      },
      description: {
        html: outdent`
          <ul>
            <li>you're not sure it's chickenpox</li>
            <li>the skin around the blisters is red, hot or painful (signs of infection)</li>
            <li>your child is <a href="https://www.nhs.uk/conditions/dehydration">dehydrated</a></li>
            <li>you're concerned about your child or they get worse</li>
          </ul>
          <p>Tell the receptionist you think it's chickenpox before going in. They may recommend a special appointment time if other patients are at risk.</p>
        `
      },
      variant: "non-urgent"
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "urgent (red)": {
    context: {
      heading: "Ask for an urgent GP appointment if:",
      description: {
        html: outdent`
          <ul>
            <li>you're an adult and have chickenpox</li>
            <li>you're pregnant and haven't had chickenpox before and you've been near someone with it</li>
            <li>you have a weakened immune system and you've been near someone with chickenpox</li>
            <li>you think your newborn baby has chickenpox</li>
          </ul>
          <p>In these situations, your GP can prescribe medicine to prevent complications. You need to take it within 24 hours of the spots coming out.</p>
        `
      },
      variant: "urgent"
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "emergency (red and black)": {
    context: {
      heading: "Call 999 if you have sudden chest pain that:",
      description: {
        html: outdent`
          <ul>
            <li>spreads to your arms, back, neck or jaw</li>
            <li>makes your chest feel tight or heavy</li>
            <li>also started with shortness of breath, sweating and feeling or being sick</li>
          </ul>
          <p>You could be having a heart attack. Call 999 immediately as you need immediate treatment in hospital.</p>
        `
      },
      variant: "emergency"
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "emergency (red and black) with action link": {
    context: {
      heading: "Call 999 or go to A&E now if:",
      description: {
        html: outdent`
          <ul>
            <li>you're coughing up more than just a few spots or streaks of blood – this could be a sign of serious bleeding in your lungs</li>
            <li>you have severe difficulty breathing – you're gasping, choking or not able to get words out</li>
          </ul>
          ${components.render("action-link", {
            context: {
              text: "Find your nearest A&E",
              variant: "reverse",
              href: "#"
            }
          })}
        `
      },
      variant: "emergency"
    }
  },
  "primary (with chevron)": {
    context: {
      heading: {
        text: "Breast screening",
        size: "m"
      },
      href: "#",
      variant: "primary",
      clickable: true
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "primary (with chevron) opens in a new tab": {
    context: {
      heading: {
        text: "Breast screening",
        size: "m"
      },
      href: "#",
      variant: "primary",
      clickable: true,
      openInNewTab: true
    }
  },
  "primary (with chevron and description)": {
    context: {
      heading: {
        text: "Introduction to care and support",
        size: "m"
      },
      description:
        "A quick guide for people who have care and support needs and their carers",
      href: "#",
      clickable: true,
      variant: "primary"
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "clickable": {
    context: {
      heading: {
        text: "Introduction to care and support",
        size: "m"
      },
      description:
        "A quick guide for people who have care and support needs and their carers",
      href: "#",
      clickable: true
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "clickable opens in a new tab": {
    context: {
      heading: {
        text: "Introduction to care and support",
        size: "m"
      },
      description:
        "A quick guide for people who have care and support needs and their carers",
      href: "#",
      clickable: true,
      openInNewTab: true
    }
  },
  "clickable with description link": {
    context: {
      heading: {
        text: "91",
        visuallyHiddenText: "Applicants",
        classes: "nhsuk-u-font-size-64 nhsuk-u-margin-bottom-1"
      },
      description: {
        text: "Applicants",
        href: "#"
      },
      clickable: true
    },
    options: {
      width: "one-quarter"
    }
  },
  "clickable with description link opens in a new tab": {
    context: {
      heading: {
        text: "91",
        visuallyHiddenText: "Applicants",
        classes: "nhsuk-u-font-size-64 nhsuk-u-margin-bottom-1"
      },
      description: {
        text: "Applicants",
        href: "#",
        openInNewTab: true
      },
      clickable: true
    },
    options: {
      width: "one-quarter"
    }
  },
  "secondary": {
    context: {
      heading: {
        text: "Urgent and emergency care services",
        size: "m"
      },
      description:
        "Services the NHS provides if you need urgent or emergency medical help",
      href: "#",
      clickable: true,
      variant: "secondary"
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "feature": {
    context: {
      variant: "feature",
      heading: "Feature card heading",
      description: "Feature card description."
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "feature with A to Z content": {
    context: {
      heading: {
        text: "A",
        id: "a",
        size: "m"
      },
      variant: "feature",
      description: {
        html: outdent`
          <ul class="nhsuk-list nhsuk-list--border">
            <li><a href="#/conditions/abdominal-aortic-aneurysm/">AAA, see Abdominal aortic aneurysm</a></li>
            <li><a href="#/conditions/abdominal-aortic-aneurysm/">Abdominal aortic aneurysm</a></li>
            <li><a href="#/conditions/abscess/">Abscess</a></li>
          </ul>
        `
      }
    }
  },
  "feature with summary list": {
    context: {
      heading: "Feature card heading",
      description: {
        html: components.render(
          "summary-list",
          summaryListExamples["example person: Karen Francis (no border)"]
        )
      },
      variant: "feature"
    }
  },
  "feature with nested card and summary list": {
    context: {
      heading: "Flu: Follow-up requested",
      description: {
        html: outdent`
          <p>Sarah Philips (Mum) would like to speak to a member of the team about other options for their child's vaccination.</p>
          ${components.render("button", {
            context: {
              text: "Record a new consent response",
              variant: "secondary",
              href: "#"
            }
          })}
          <h3 class="nhsuk-heading-s">Consent responses</h3>
          ${components.render("summary-list", {
            context: {
              card: {
                heading: {
                  text: "Sarah Philips (Mum)",
                  level: 4
                },
                href: "#",
                clickable: true
              },
              rows: [
                {
                  key: {
                    text: "Email address"
                  },
                  value: {
                    text: "sarah.philips@example.com"
                  }
                },
                {
                  key: {
                    text: "Date"
                  },
                  value: {
                    text: "25 August 2025 at 4:04 pm"
                  }
                },
                {
                  border: false,
                  key: {
                    text: "Response"
                  },
                  value: {
                    html: components.render("tag", {
                      context: {
                        text: "Follow up requested",
                        colour: "orange"
                      }
                    })
                  }
                }
              ]
            }
          })}
        `
      },
      variant: "feature"
    }
  },
  "warning": {
    context: {
      heading: "School, nursery or work",
      description:
        "Stay away from school, nursery or work until all the spots have crusted over. This is usually 5 days after the spots first appeared.",
      variant: "warning"
    }
  },
  "warning with actions": {
    context: {
      heading: "School, nursery or work",
      description:
        "Stay away from school, nursery or work until all the spots have crusted over. This is usually 5 days after the spots first appeared.",
      variant: "warning",
      actions: {
        items: [
          {
            text: "Dismiss",
            href: "#/dismiss"
          }
        ]
      }
    }
  },
  "with image": {
    context: {
      image: {
        src: "/nhsuk-frontend/assets/example-image-exercise.jpg"
      },
      heading: {
        text: "Exercise",
        size: "m"
      },
      description:
        "Programmes, workouts and tips to get you moving and improve your fitness and wellbeing",
      href: "#",
      clickable: true
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
    }
  },
  "with image and caption": {
    context: {
      image: {
        html: components.render("images", imageExamples["default"])
      },
      heading: {
        text: "Exercise",
        size: "m"
      },
      description:
        "Programmes, workouts and tips to get you moving and improve your fitness and wellbeing",
      href: "#",
      clickable: true
    }
  },
  "with image and heading HTML": {
    context: {
      image: {
        src: "/nhsuk-frontend/assets/example-image-prototype-kit.png"
      },
      href: "https://digital.nhs.uk/blog/design-matters/2025/why-we-are-reinvesting-in-the-nhs-prototype-kit",
      clickable: true,
      heading: {
        text: "Why we are reinvesting in the NHS prototype kit",
        html: outdent`
          <p class="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-0"><span class="nhsuk-u-visually-hidden">Published on: </span>21 July 2025</p>
          <p class="nhsuk-body-s nhsuk-u-font-weight-bold">NHS England Design Matters blog</p>
        `,
        size: "m"
      },
      description:
        "Frankie Roberto and Mike Gallagher explain why we revived the NHS prototype kit, the benefits of prototyping in code and how digital teams in the NHS can get started using it."
    },
    options: {
      width: "one-half"
    }
  },
  "top task": {
    context: {
      heading: {
        text: "Order a repeat prescription",
        size: "xs",
        level: 3
      },
      href: "#",
      clickable: true
    },
    options: {
      width: "one-third"
    },
    screenshot: {
      viewports: ["mobile", "tablet", "desktop"]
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
