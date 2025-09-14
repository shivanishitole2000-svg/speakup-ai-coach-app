import React, { useState, useRef, useEffect } from 'react';
import { Message, MessageSender, AIMessageContent } from './types';
import { getAIAssistantResponse } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import InputBar from './components/InputBar';
import WelcomeMessage from './components/WelcomeMessage';
import LoadingIndicator from './components/LoadingIndicator';
import { LogoIcon } from './components/Icons';

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel(); // purani voice stop
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.95; // thoda slow bolna
  window.speechSynthesis.speak(utter);
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: MessageSender.USER,
      text: text.trim(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const history = messages.slice(-6); // Keep context limited
      const aiResponseContent: AIMessageContent = await getAIAssistantResponse(text.trim(), history);
      
      speak(aiResponseContent.reply + " " + (aiResponseContent.correction || ""));

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: MessageSender.AI,
        text: `${aiResponseContent.reply} ${aiResponseContent.follow_up}`,
        aiContent: aiResponseContent,
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Sorry, I couldn't get a response. Please check your API key and try again. Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-800 text-white font-sans">
      <header className="flex items-center justify-center p-4 border-b border-slate-700 shadow-md bg-slate-900/50 backdrop-blur-sm">
        <LogoIcon className="w-8 h-8 text-cyan-400 mr-3" />
        <h1 className="text-2xl font-bold text-slate-100">SpeakUp AI Coach</h1>
      </header>
      
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.length === 0 && !isLoading && <WelcomeMessage />}
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && <LoadingIndicator />}
        {error && <div className="text-center text-red-400 p-2 rounded-md bg-red-900/50">{error}</div>}
      </main>
      
      <footer className="p-4 bg-slate-900/50 border-t border-slate-700">
        <div className="max-w-3xl mx-auto">
          <InputBar onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
};

export default App;
