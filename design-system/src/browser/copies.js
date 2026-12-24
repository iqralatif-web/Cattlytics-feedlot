const row = (...cells) => ({ key: crypto.randomUUID(), cells: cells.map((component) => ({ key: crypto.randomUUID(), f: 1 / cells.length, items: [component] })) });
const widget = (name, show, texts) => ({ component: `Widgets/${name}`, variant: show && `Show=${show}`, texts });
const heading = (show) => row(widget('Heading', show));
const cards = (name, shows) => row(...shows.map((show) => widget(name, show)));

// The ready-made screens as rows of containers, for an editable copy. `menu` is the highlighted side menu item.
export const COPIES = {
  't-dashboard': () => {
    const last = row(widget('Workers'), widget('Finances'));
    last.cells[0].f = 1 / 3;
    last.cells[1].f = 2 / 3;
    return {
      menu: 'Dashboard',
      head: widget('Page Header', 'Dashboard'),
      rows: [
        cards('Summary Card', ['Animals', 'Activities', 'Workers', 'Groups', 'Locations']),
        heading('Latest Activities'),
        cards('Latest Activity Card', ['Weight Measurement', 'Pregnancy Check', 'Pasture Movement']),
        heading('Needs Attention'),
        row(widget('Activity Tracker'), widget('Cows Ready for Calving'), widget('Pasture Rotation Alert')),
        row(widget('Animals to Keep an Eye On'), widget('Upcoming Tasks'), widget('Activity Alert')),
        heading('Team and Finances'),
        last,
      ],
    };
  },
  't-cattle': () => ({
    menu: 'Cattle',
    head: widget('Page Header', 'Manage Cattle'),
    rows: [
      cards('KPI Card', ['Total Animals', 'Bulls', 'Cows', 'Calves', 'Repl. Heifers', 'Steers', 'Pregnant Cows']),
      row(widget('Cattle List')),
    ],
  }),
  't-analytics': () => ({
    menu: 'Analytics',
    head: widget('Page Header', 'Analytics'),
    rows: [
      row(widget('Period')),
      row(widget('Summary Card', 'Animals', [{ from: 'Animals', at: 0, to: 'Head on feed' }]), widget('Summary Card', 'Daily gain'), widget('Summary Card', 'Feed conversion'), widget('Summary Card', 'Cost per lb gain')),
      row(widget('Feed usage'), widget('Weight change'), widget('Cattle by Type')),
      row(widget('Rainfall')),
      heading('Pen Occupancy'),
      cards('Pen', ['Prairie Pasture', 'Moorland Pasture', 'North Pen', 'South Pen']),
    ],
  }),
  't-history': () => ({ menu: 'History', head: widget('Page Header', 'History'), rows: [row(widget('History List'))] }),
};
