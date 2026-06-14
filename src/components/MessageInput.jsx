import { useState } from 'react';

export default function MessageInput({ onSend }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSend(value.trim());
    setValue('');
  };

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <textarea
        rows={1}
        placeholder="Type a message…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required
        style={{ flex: 1, resize: 'none' }}
      />
      <button type="submit" className="btn-primary">Send</button>
    </form>
  );
}
