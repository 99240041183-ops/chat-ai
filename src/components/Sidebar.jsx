import React from 'react';

export default function Sidebar({ onNewChat }) {
  // Mock history
  const history = [
    "What is React?",
    "How to build a Chatbot",
    "Tailwind vs CSS Modules",
    "Explain Quantum Computing"
  ];

  return (
    <aside className="sidebar glass">
      <button className="new-chat-btn" onClick={onNewChat}>
        <span>+</span> New Chat
      </button>
      
      <div className="chat-history">
        {history.map((item, idx) => (
          <div key={idx} className="history-item">
            💬 {item}
          </div>
        ))}
      </div>
    </aside>
  );
}
