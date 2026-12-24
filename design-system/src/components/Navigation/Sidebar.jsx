import { Logo } from '../Foundations/Logo.jsx';
import * as I from '../Icons';
import { cx, drawIcon, useValue } from '../shared.jsx';

export const SIDEBAR_ITEMS = [
  ['Dashboard', I.Dashboard], ['Scheduler', I.Scheduler], ['Purchase Order', I.PurchaseOrder], ['Lots', I.Lots], ['Cattle', I.Cattle],
  ['Locations', I.Locations], ['Activities', I.Activities], ['Inventory', I.Inventory], ['Protocols', I.Protocols], ['Ration', I.Ration],
  ['Feed Plan', I.FeedPlan], ['Feed Call', I.FeedCall], ['Media Library', I.MediaLibrary], ['Ingestion Monitoring', I.IngestionMonitoring],
  ['Scales', I.Scales], ['Feeding Data', I.FeedingData], ['Weight Data', I.WeightData], ['Shipping', I.Shipping], ['Groups', I.Groups],
  ['Analytics', I.Analytics], ['Cattle Counting', I.CattleCounting], ['Reports', I.Reports], ['Finances', I.Finances], ['Users', I.Users],
  ['History', I.RanchManagement], ['Menus Planner', I.MenusPlanner], ['Dropdown Configuration', I.DropdownConfiguration],
].map(([label, icon]) => ({ label, icon }));

export function SidebarItem({ label, icon, state = 'Default', layout = 'Expanded', ...props }) {
  const active = state === 'Active';
  const collapsed = layout === 'Collapsed';
  return (
    <button type="button" className={cx('cl-side-item', active && 'is-active', collapsed && 'is-collapsed')} aria-current={active ? 'page' : undefined} aria-label={label} title={collapsed ? label : undefined} {...props}>
      {drawIcon(icon, 20)}
      {!collapsed && <span>{label}</span>}
    </button>
  );
}

// Collapsed, only the mark at the start of the logo has room.
export const SidebarLogo = ({ collapsed }) => <div className="cl-side-logo">{collapsed ? <Logo width="26" viewBox="0 0 26 23.4" /> : <Logo width="108" height="20" />}</div>;

export function Sidebar({ items = SIDEBAR_ITEMS, active, defaultActive = items[0]?.label, onSelect, state, defaultState = 'Expanded', onStateChange }) {
  const [current, select] = useValue(active, defaultActive, onSelect);
  const [layout, setLayout] = useValue(state, defaultState, onStateChange);
  const collapsed = layout === 'Collapsed';
  return (
    <nav className={cx('cl-sidebar', collapsed && 'is-collapsed')} aria-label="Main">
      <SidebarLogo collapsed={collapsed} />
      {items.map((item) => (
        <SidebarItem key={item.label} {...item} layout={layout} state={item.label === current ? 'Active' : 'Default'} onClick={() => select(item.label)} />
      ))}
      <button type="button" className="cl-side-collapse" aria-expanded={!collapsed} aria-label={collapsed ? 'Expand' : 'Collapse'} onClick={() => setLayout(collapsed ? 'Expanded' : 'Collapsed')}>
        <I.Collapse size={16} />
        {!collapsed && <span>Collapse</span>}
      </button>
    </nav>
  );
}
