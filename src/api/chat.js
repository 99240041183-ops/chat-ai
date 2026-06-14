// src/api/chat.js

// Simple mock chat service
export async function fetchChatResponse(message) {
  // Simulate a delay
  await new Promise((r) => setTimeout(r, 500));
  // Echo the user message with a simple reply
  return {
    role: "assistant",
    content: `You said: "${message}". This is a mock response.`,
  };
}
