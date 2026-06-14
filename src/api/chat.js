import Groq from 'groq-sdk';

/**
 * Streams response from Groq API (Llama 3)
 * @param {Array} history - Full chat history array [{role: 'user'|'assistant', content: '...'}]
 * @param {function} onToken - Callback fired when a new chunk of text arrives
 */
export async function streamChatResponse(history, onToken) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  
  if (!apiKey) {
    // Fallback if no API key is provided
    const words = "I'm sorry, but it seems the Groq API key is missing. Please check your .env.local file.".split(' ');
    for (let i = 0; i < words.length; i++) {
      onToken((i === 0 ? '' : ' ') + words[i]);
      await new Promise(r => setTimeout(r, 30));
    }
    return;
  }

  try {
    const groq = new Groq({ 
      apiKey,
      dangerouslyAllowBrowser: true // Required for frontend execution
    });

    // Start chat session with Groq
    const stream = await groq.chat.completions.create({
      messages: history,
      model: "llama-3.1-8b-instant", // Fast and capable model
      temperature: 0.7,
      stream: true,
    });

    for await (const chunk of stream) {
      const token = chunk.choices[0]?.delta?.content || "";
      if (token) {
        onToken(token);
      }
    }
  } catch (error) {
    console.error("Groq API Error:", error);
    onToken("\n\n**Error:** Sorry, there was an issue connecting to the AI. Check console for details.");
  }
}
