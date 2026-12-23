import { useState } from 'react';
import { Backdrop, InputText, InputTextArea, Modal } from '../components';
import { useCopy } from './copy.js';
import { templatePrompt } from './library.js';

// A published page cannot add a screen to itself, so this writes the prompt that does.
export function CreateTemplate({ onClose }) {
  const [name, setName] = useState('');
  const [about, setAbout] = useState('');
  const [error, setError] = useState('');
  const [state, copy] = useCopy();
  const submit = () => (name.trim() ? copy(templatePrompt(name.trim(), about.trim())) : setError('Enter a name for the template.'));
  return (
    <Backdrop label="Create new template" onClose={onClose}>
      <Modal type="Form" title="Create new template" primaryAction={state || 'Copy prompt'} onPrimary={submit} secondaryAction="Close" onSecondary={onClose}>
        <p>Describe the screen, then paste the copied prompt into Claude Code to have it built from the Cattlytics components.</p>
        <InputText label="Template name" placeholder="Feed Plan" required value={name} error={error} onChange={(e) => { setName(e.target.value); setError(''); }} />
        <InputTextArea label="What should it show?" placeholder="A table of feed plans with filters" value={about} onChange={(e) => setAbout(e.target.value)} />
      </Modal>
    </Backdrop>
  );
}
