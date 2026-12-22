import { useRef } from 'react';
import { Button } from '../Actions/Button.jsx';
import { MediaLibrary } from '../Icons';

// Calls onFiles with the chosen or dropped files.
export function FileUpload({ title, supportedFiles, accept, multiple, onFiles }) {
  const input = useRef(null);
  return (
    <div
      className="cl-upload"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onFiles?.([...e.dataTransfer.files]);
      }}
    >
      <svg aria-hidden="true"><rect x="0.5" y="0.5" rx="7.5" /></svg>
      <b>{title}</b>
      <small>{supportedFiles}</small>
      <i>Or</i>
      <Button icon={MediaLibrary} onClick={() => input.current.click()}>Choose a file</Button>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          onFiles?.([...e.target.files]);
          e.target.value = '';
        }}
      />
    </div>
  );
}
