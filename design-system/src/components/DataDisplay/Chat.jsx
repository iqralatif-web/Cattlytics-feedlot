import { IconButton } from '../Actions/IconButton.jsx';
import { Microphone, Send } from '../Icons';

export function ChatBubble({ children }) {
  return <div className="cl-bubble">{children}</div>;
}

// onSend gets the trimmed text, then the box clears.
export function ChatInput({ placeholder = 'Type your message', onSend, onMicrophone }) {
  const submit = (e) => {
    e.preventDefault();
    const text = new FormData(e.currentTarget).get('message').trim();
    if (!text) return;
    onSend?.(text);
    e.currentTarget.reset();
  };
  return (
    <form className="cl-chat-input" onSubmit={submit}>
      <span>
        <input name="message" autoComplete="off" aria-label={placeholder} placeholder={placeholder} />
        <button type="button" aria-label="Record a message" onClick={onMicrophone}><Microphone size={20} /></button>
      </span>
      {/* the type prop names the Figma variant, so submit goes through the form */}
      <IconButton type="Dark" icon={Send} label="Send" onClick={(e) => e.currentTarget.form.requestSubmit()} />
    </form>
  );
}
