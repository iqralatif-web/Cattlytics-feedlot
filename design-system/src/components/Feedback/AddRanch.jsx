import { useState } from 'react';
import { ChoicePill } from '../Forms/ChoicePill.jsx';
import { Field } from '../Forms/Field.jsx';
import { InputText } from '../Forms/InputText.jsx';
import { Modal } from './Modal.jsx';

// Put it inside a Backdrop to open it over the page. ranches are the existing ones, so a name is used once.
export function AddRanch({ ranches, organizations, onClose, onAdd }) {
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
    <Modal type="Form" title="Add Ranch" secondaryAction="Cancel" onSecondary={onClose} primaryAction="Save" onPrimary={save}>
      <InputText label="Ranch Name" required maxLength={40} placeholder="Enter ranch name" value={name} error={errors.name} onChange={(e) => { setName(e.target.value); setErrors({ ...errors, name: undefined }); }} />
      <div role="radiogroup" aria-label="Organization" className="cl-choices">
        <Field label="Organization" required error={errors.organization}>
          {organizations.map((o) => <ChoicePill key={o} control="Radio" name="organization" label={o} checked={o === organization} onChange={() => { setOrganization(o); setErrors({ ...errors, organization: undefined }); }} />)}
        </Field>
      </div>
    </Modal>
  );
}
