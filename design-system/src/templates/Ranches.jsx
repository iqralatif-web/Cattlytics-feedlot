import { useState } from 'react';
import { Backdrop, ChoicePill, Field, IconButton, Icons as I, InputText, Menu, Modal } from '../components';
import { cx, useListbox } from '../components/shared.jsx';
import { ORGANIZATIONS } from './data.js';

export function RanchSwitcher({ ranches, current, onChange, onAdd }) {
  const list = useListbox({ count: ranches.length, onPick: (i) => onChange(ranches[i]) });
  return (
    <>
      <div className="tpl-ranch" ref={list.box}>
        <button {...list.trigger} aria-label={`Ranch: ${current.name}`} title={current.name}>
          <I.RanchManagement size={20} />
          <span>{current.name}</span>
          <I.CaretSmall size={16} />
        </button>
        {list.open && (
          <Menu aria-label="Ranches">
            {ranches.map((r, i) => (
              <div key={r.name} role="option" aria-selected={r === current} className={cx('tpl-ranch-option', i === list.active && 'is-active')} {...list.option(i)}>
                <span>
                  <b>{r.name}</b>
                  <small>{r.organization}</small>
                </span>
                {r === current && <I.Tick size={20} />}
              </div>
            ))}
          </Menu>
        )}
      </div>
      <IconButton icon={I.Plus} label="Add Ranch" title="Add Ranch" onClick={onAdd} />
    </>
  );
}

export function AddRanch({ ranches, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [errors, setErrors] = useState({});
  const save = () => {
    const trimmed = name.trim();
    const taken = ranches.some((r) => r.name.toLowerCase() === trimmed.toLowerCase());
    const found = {
      name: !trimmed ? 'Enter a ranch name' : taken ? 'This ranch name is already in use' : undefined,
      organization: organization ? undefined : 'Choose an organization',
    };
    if (found.name || found.organization) setErrors(found);
    else onAdd({ name: trimmed, organization });
  };
  return (
    <Backdrop label="Add Ranch" onClose={onClose}>
      <Modal type="Form" title="Add Ranch" secondaryAction="Cancel" onSecondary={onClose} primaryAction="Save" onPrimary={save}>
        <InputText label="Ranch Name" required maxLength={40} placeholder="Enter ranch name" value={name} error={errors.name} onChange={(e) => { setName(e.target.value); setErrors({ ...errors, name: undefined }); }} />
        <div role="radiogroup" aria-label="Organization" className="tpl-organizations">
          <Field label="Organization" required error={errors.organization}>
            {ORGANIZATIONS.map((o) => <ChoicePill key={o} control="Radio" name="organization" label={o} checked={o === organization} onChange={() => { setOrganization(o); setErrors({ ...errors, organization: undefined }); }} />)}
          </Field>
        </div>
      </Modal>
    </Backdrop>
  );
}
