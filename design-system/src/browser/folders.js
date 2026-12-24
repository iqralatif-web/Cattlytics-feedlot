// The folders of the list beside the builder, in order: name, the component on its cover, and what goes in.
// The first folder that takes a component has it. Whatever none takes goes in the last one.
const FOLDERS = [
  ['Charts', 'Widgets/Cattle by Type', /^Widgets\/(Finances|Feed usage|Weight change|Cattle by Type|Rainfall)$|\/Chart\/|\/Progress Bar$/],
  ['Tables', 'Data Display/Table/Default', /\/Table\//],
  ['Tags and details', 'Data Display/Status Badge', /\/(Status Badge|Tag|Chip|Fact Chip|Detail Item|History Row)(\/|$)/],
  ['Calendar and chat', 'Data Display/Calendar/Event', /\/(Calendar|Chat)\//],
  ['Cards', 'Widgets/KPI Card', /^(Widgets|Data Display)\//],
  ['Navigation', 'Navigation/Tabs/Item', /^Navigation\//],
  ['Buttons', 'Actions/Button', /^Actions\//],
  ['Form fields', 'Forms/Checkbox/Field', /^Forms\//],
  ['Messages and states', 'Feedback/Toast', /^(Feedback|States)\//],
  ['Icons and logo', 'Icons/Cattle', /./],
];

export function foldersOf(listed) {
  const folders = FOLDERS.map(([name, cover]) => ({ name, cover: listed.find((o) => o.name === cover), items: [] }));
  for (const item of listed) folders[FOLDERS.findIndex(([, , takes]) => takes.test(item.name))].items.push(item);
  folders.unshift(...folders.splice(4, 1)); // Cards, which takes what the four before it leave, is shown first.
  return folders.filter((f) => f.items.length);
}
