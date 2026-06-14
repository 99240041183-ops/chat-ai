import React, { useEffect, useRef } from 'react';
import { marked } from 'marked';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';

// Configure marked to use highlight.js
marked.setOptions({
  highlight: function (code, lang) {
    const language = hljs.getLanguage(lang) ? lang : 'plaintext';
    return hljs.highlight(code, { language }).value;
  },
  breaks: true,
});

/**
 * ChatWindow displays chat messages with markdown rendering.
 * Props:
 *   messages: array of { role: 'user' | 'assistant', content: string }
 *   isTyping: boolean flag to show typing indicator
 */
export default function ChatWindow({ messages, isTyping }) {
  const scrollRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  return (
    <div className="chat-window glass">
      {messages.map((msg, idx) => (
        <div key={idx} className={`bubble ${msg.role}`}>{/* role adds 'user' or 'assistant' */}
          <div
            className="message-content"
            dangerouslySetInnerHTML={{ __html: marked(msg.content) }}
          />
        </div>
      ))}
      {isTyping && (
        <div className="typing-indicator">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
        </div>
      )}
      <div ref={scrollRef} />
    </div>
  );
}
