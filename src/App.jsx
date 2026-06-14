import { useState } from 'react';
import ChatWindow from './components/ChatWindow.jsx';
import MessageInput from './components/MessageInput.jsx';
import Sidebar from './components/Sidebar.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { streamChatResponse } from './api/chat.js';
import './index.css';
import './theme.css';

function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I'm your premium AI assistant. How can I help you today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");

  const handleSend = async (text) => {
    // Add user message
    const userMsg = { role: 'user', content: text };
    let newMessages = [];
    setMessages((prev) => {
      newMessages = [...prev, userMsg];
      return newMessages;
    });
    setIsTyping(true);
    setStreamingContent(""); // Clear streaming buffer

    let fullResponse = "";
    
    // Call the streaming API with full history
    await streamChatResponse(newMessages, (token) => {
      fullResponse += token;
      setStreamingContent(fullResponse);
    });

    // Once streaming finishes, commit it to messages array
    setMessages((prev) => [...prev, { role: 'assistant', content: fullResponse }]);
    setStreamingContent("");
    setIsTyping(false);
  };

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: "Hello! I'm your premium AI assistant. How can I help you today?" }]);
  }

  return (
    <div className="app-layout">
      <Sidebar onNewChat={clearChat} />
      <div className="main-area">
        <div className="top-nav">
          <div className="model-selector">Premium AI Model ✨</div>
          <ThemeToggle />
        </div>
        <ChatWindow messages={messages} isTyping={isTyping} streamingContent={streamingContent} />
        <MessageInput onSend={handleSend} isTyping={isTyping} />
      </div>
    </div>
  );
}

export default App;
