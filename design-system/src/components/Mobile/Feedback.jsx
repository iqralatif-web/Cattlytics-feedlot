import { Bell, Close, Tick } from '../Icons';
import { MobileButton } from './Actions.jsx';
import { MobileHomeIndicator } from './Navigation.jsx';

export function MobileBottomSheet({ title, message, cancel = 'Cancel', action = 'Yes', showButtons = true, onCancel, onAction }) {
  return (
    <div className="cl-m-sheet" role="dialog" aria-label={title}>
      <h2>{title}</h2>
      <p>{message}</p>
      {showButtons && <div><MobileButton type="Outline" onClick={onCancel}>{cancel}</MobileButton><MobileButton onClick={onAction}>{action}</MobileButton></div>}
      <MobileHomeIndicator />
    </div>
  );
}

export function MobileAssistantPopover({ greeting = 'Hey there,', message = 'I can help you with your farm:', items = [], cancel = 'Not now', action = 'Start chat', onClose, onAction }) {
  return (
    <div className="cl-m-popover" role="dialog" aria-label={greeting}>
      <header><b>{greeting}</b><button type="button" aria-label="Close" onClick={onClose}><Close size={16} /></button></header>
      <p>{message}</p>
      <ul>{items.map((item) => <li key={item}><Tick size={16} />{item}</li>)}</ul>
      <div><MobileButton type="Outline" size="Small" onClick={onClose}>{cancel}</MobileButton><MobileButton type="Outline" size="Small" onClick={onAction}>{action}</MobileButton></div>
    </div>
  );
}

export const MobileAlertBanner = ({ children, ...props }) => <div className="cl-m-alert" role="alert" {...props}><Bell size={24} />{children}</div>;

// Scan works only once a reader is connected.
export function MobileReaderBanner({ children = 'EID Reader Not Connected', action = 'Scan', onAction }) {
  return <div className="cl-m-reader" role="status">{children}<MobileButton type={onAction ? 'Outline' : 'Disabled'} size="Small" onClick={onAction}>{action}</MobileButton></div>;
}

export function MobileDeviceBanner({ device = 'EID Reader', action = 'Change device', onAction }) {
  return <div className="cl-m-device">{device}<button type="button" onClick={onAction}>{action}</button></div>;
}
