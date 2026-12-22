# Cattlytics-feedlot

The documentation and component reference for the existing Cattlytics design system. It helps people and Claude Code find and reuse the components that already exist in Figma instead of recreating them.

The components themselves are in Figma, on the [Cattlytics – Design System](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191295) page. This repository has no frontend code at this stage.

## What's here

| File | Purpose |
|---|---|
| [COMPONENTS.md](COMPONENTS.md) | The searchable registry of 94 UI components and 127 icons, with names, variants, properties, states, Figma sections and links |
| [CLAUDE.md](CLAUDE.md) | The rules Claude Code follows when it builds a screen |

## Build a screen with Claude Code

1. Open this repository in Claude Code, which reads `CLAUDE.md` automatically.
2. Make sure the Figma connection is on and can open the Cattlytics Main file.
3. Name the components you want. Everyday names work:

   > Build this screen using the existing Cattlytics Header, Sidebar, Search and Table components.

Claude looks up each name in the registry and uses the matching Figma component:

| You say | Claude uses |
|---|---|
| Header | `Navigation/Header` |
| Sidebar | `Navigation/Sidebar` |
| Search | `Forms/Input/Search` |
| Table | `Data Display/Table/Default` |

For a specific version, add the variant, such as "the collapsed Sidebar" or `Actions/Button/Secondary`.

## Find a component yourself

- Start with [Quick lookup](COMPONENTS.md#quick-lookup) for everyday names.
- Search `COMPONENTS.md` for a category: `Foundations`, `Navigation`, `Actions`, `Forms`, `Data Display`, `Feedback`, `States` or `Icons`.
- Follow the node link in an entry to open the component in Figma.
- Check [Known gaps](COMPONENTS.md#known-gaps) for states and components that haven't been designed.

## Keep it up to date

When a component is added, renamed or removed in Figma, update `COMPONENTS.md` in the same piece of work. Only document what exists in Figma.
