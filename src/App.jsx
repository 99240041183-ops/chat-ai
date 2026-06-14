import { useState } from 'react';
import ChatWindow from './components/ChatWindow.jsx';
import MessageInput from './components/MessageInput.jsx';
import Sidebar from './components/Sidebar.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { fetchChatResponse } from './api/chat.js';
import './index.css';
import './theme.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (text) => {
    const userMsg = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    const reply = await fetchChatResponse(text);
    setMessages((prev) => [...prev, reply]);
    setIsTyping(false);
  };

  return (
    <div className="app-layout" style={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <div className="main-area" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <ThemeToggle />
        <ChatWindow messages={messages} isTyping={isTyping} />
        <MessageInput onSend={handleSend} />
      </div>
    </div>
  );
}

export default App;
