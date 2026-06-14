import React from 'react';

export default function Sidebar() {
  // Placeholder chat list – could be replaced with real history later
  const chats = ['Chat 1', 'Chat 2', 'Chat 3'];

  return (
    <aside className="sidebar glass">
      <h2>Chats</h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {chats.map((c, i) => (
          <li key={i} style={{ padding: '0.5rem 0' }}>{c}</li>
        ))}
      </ul>
    </aside>
  );
}
