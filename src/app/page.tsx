'use client';

import { useChat } from '@ai-sdk/react';
import { useState, FormEvent } from 'react';

/**
 * ChatComponent - A basic chat interface using the Vercel AI SDK's useChat hook.
 */
export default function ChatComponent() {
  const [currentInput, setCurrentInput] = useState('');

  const { messages, sendMessage, status } = useChat();
  const isProcessing = status === 'submitted' || status === 'streaming';

  const handleUserSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (currentInput.trim() === '') return;

    sendMessage({ text: currentInput });

    setCurrentInput('');
  };

  return (
    <div className="flex flex-col h-screen p-4 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">AI Coding Partner Chat 🤖</h1>
      
      <div className="flex-1 overflow-y-auto space-y-4 p-4 border rounded-lg bg-white shadow-inner">
        {messages.length === 0 && (
          <p className="text-gray-500">Start the conversation! Ask me about code. 😊</p>
        )}
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`p-3 rounded-lg max-w-lg ${
              message.role === 'user' 
                ? 'ml-auto bg-blue-100 text-right' 
                : 'mr-auto bg-gray-200 text-left'
            }`}
          >
            <strong className="font-semibold capitalize">
              {message.role === 'user' ? 'You' : 'Assistant'}:
            </strong>
            <div className="whitespace-pre-wrap">
              {message.parts.map((part, index) => {
                if (part.type === 'text') {
                  return <span key={index}>{part.text}</span>;
                }
                return null; 
              })}
            </div>
          </div>
        ))}
        {status === 'streaming' && (
            <div className="text-gray-500 italic p-3">Assistant is typing...</div>
        )}
      </div>

      <form onSubmit={handleUserSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          placeholder={isProcessing ? "Processing your request..." : "Ask me a coding question..."}
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          disabled={isProcessing}
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        />
        <button
          type="submit"
          disabled={isProcessing || currentInput.trim() === ''}
          className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
        >
          {isProcessing ? 'Wait...' : 'Send'}
        </button>
      </form>

      {status === 'error' && (
        <div className="text-red-500 mt-2">
          An error occurred. Please try again.
        </div>
      )}
    </div>
  );
}