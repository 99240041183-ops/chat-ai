import React, { useEffect, useRef } from 'react';
import { marked } from 'marked';
import hljs from 'highlight.js';
import 'highlight.js/styles/github-dark.css'; // Better dark mode syntax highlighting

// Configure marked to use highlight.js
marked.setOptions({
  highlight: function (code, lang) {
    const language = hljs.getLanguage(lang) ? lang : 'plaintext';
    return hljs.highlight(code, { language }).value;
  },
  breaks: true,
});

export default function ChatWindow({ messages, isTyping, streamingContent }) {
  const scrollRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, streamingContent]);

  return (
    <div className="chat-window">
      {/* Render all confirmed messages */}
      {messages.map((msg, idx) => (
        <div key={idx} className={`message-row ${msg.role}`}>
          <div className="message-content-wrapper">
            <div className={`avatar ${msg.role}`}>
              {msg.role === 'user' ? 'U' : 'AI'}
            </div>
            <div
              className="message-text"
              dangerouslySetInnerHTML={{ __html: marked(msg.content) }}
            />
          </div>
        </div>
      ))}

      {/* Render the message currently streaming in */}
      {isTyping && (
        <div className="message-row ai">
          <div className="message-content-wrapper">
            <div className="avatar ai">AI</div>
            <div className="message-text">
              {streamingContent ? (
                <div dangerouslySetInnerHTML={{ __html: marked(streamingContent) + '<span class="typing-cursor"></span>' }} />
              ) : (
                <div><span className="typing-cursor"></span></div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Dummy div to scroll to */}
      <div ref={scrollRef} style={{ height: '1px' }} />
    </div>
  );
}
