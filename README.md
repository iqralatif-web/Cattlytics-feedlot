# Cattlytics-feedlot

The component registry and React components of the existing Cattlytics design system. It helps people and Claude Code find and reuse the components that already exist instead of recreating them.

The designs are in Figma, on the [Cattlytics – Design System](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191295) page. Figma is the source of truth for how components look.

## What's here

| File | Purpose |
|---|---|
| [COMPONENTS.md](COMPONENTS.md) | The searchable registry of 106 web components, 66 mobile components and 143 icons, with names, variants, properties, states, Figma links and React file paths |
| [CLAUDE.md](CLAUDE.md) | The rules Claude Code follows when it builds a screen |
| [design-system/](design-system/README.md) | The web components and icons in React, and a page to browse them |

## Build a screen with Claude Code

1. Open this repository in Claude Code, which reads `CLAUDE.md` automatically.
2. To design in Figma, make sure the Figma connection is on and can open the Cattlytics Main file. Building in React doesn't need it.
3. Name the components you want. Everyday names work:

   > Build this screen using the existing Cattlytics Header, Sidebar, Search and Table components.

Claude looks up each name in the registry and uses the matching component:

| You say | Figma component | React component |
|---|---|---|
| Header | `Navigation/Header` | `Header` |
| Sidebar | `Navigation/Sidebar` | `Sidebar` |
| Search | `Forms/Input/Search` | `InputSearch` |
| Table | `Data Display/Table/Default` | `Table` |

For a phone screen, say so, and Claude uses the components that start with `Mobile/`. Those exist in Figma only so far.

For a specific version, add the variant, such as "the collapsed Sidebar" or `Actions/Button/Secondary`.

## Find a component yourself

- Start with [Quick lookup](COMPONENTS.md#quick-lookup) for everyday names.
- Search `COMPONENTS.md` for a category: `Foundations`, `Navigation`, `Actions`, `Forms`, `Data Display`, `Feedback`, `States` or `Icons`. Mobile names start with `Mobile/`.
- Follow the node link in an entry to open the component in Figma.
- Check [Known gaps](COMPONENTS.md#known-gaps) for states and components that haven't been designed.

## Keep it up to date

When a component is added, renamed or removed in Figma, update `COMPONENTS.md` in the same piece of work. Only document what exists in Figma.
