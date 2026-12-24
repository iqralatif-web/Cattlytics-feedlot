# Cattlytics Feedlot

This repository holds the Cattlytics design system: the component registry in [COMPONENTS.md](COMPONENTS.md) and the React components in [design-system/](design-system/README.md). Figma is the source of truth for how components look.

## Building screens and UI

These rules are mandatory for every screen, page or UI change.

1. **Always inspect [COMPONENTS.md](COMPONENTS.md) before building a new screen.** It lists every component in the Cattlytics design system, with its Figma node, variants, properties and frontend path.
2. **Search for existing components before creating new ones.** Search by the plain name ("search", "table") and by category.
3. **Reuse existing components and their variants.** Choose a variant or set a property instead of making a modified copy.
4. **Follow the established naming conventions:** `Category/Component/Variant`, as described in COMPONENTS.md.
5. **Preserve existing styling and design tokens.** Use the listed colours, text styles and measurements. Don't add new tokens or restyle a component.
6. **Avoid duplicate implementations.** Each Figma component has at most one frontend component.
7. **Only create new components when existing ones cannot meet the requirements.** Say which components you checked and why they don't fit.

## Workflow for a new screen

1. List the components the request names or implies, and match each one to its exact entry in COMPONENTS.md. For a mobile screen, use the components that start with `Mobile/`.
2. For each match, check its status in the Frontend mapping table:
   - **Implemented:** import it from `design-system/src/components`. Read the file at the listed path for its props.
   - **Figma only:** open its Figma node and reuse that design exactly. Don't work from memory or guess values. If you can't reach Figma, say so.
   - **Designing in Figma:** place an instance of the component in the Cattlytics Main file.
3. Include the dependencies listed in the entry, and reuse those too.
4. If a needed state or component is under Known gaps, ask before designing it.
5. Tell the user which components you used, and which were missing.

## Keeping the registry accurate

- When you implement a component, add its name and file path to the Frontend mapping table in the same change, and set the status to Implemented.
- When a component is added, renamed or removed in Figma, update COMPONENTS.md to match.
- Never list a component or file path that doesn't exist.
- Don't change the original product screens in Figma while working on the library.
