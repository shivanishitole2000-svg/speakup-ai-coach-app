import React, { useState, useEffect } from 'react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { SendIcon, MicrophoneIcon, StopCircleIcon } from './Icons';

interface InputBarProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const InputBar: React.FC<InputBarProps> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');
  const { isListening, transcript, startListening, stopListening, browserSupportsSpeechRecognition } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setText(transcript);
    }
  }, [transcript]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
      if(isListening) stopListening();
    }
  };
  
  const handleMicClick = () => {
    if (isLoading) return;
    if (isListening) {
      stopListening();
    } else {
      setText('');
      startListening();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 md:gap-4">
      <div className="flex-grow relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder={isListening ? 'Listening...' : 'Type or speak your message...'}
          className="w-full h-12 p-3 pr-12 text-base bg-slate-700 text-slate-100 rounded-2xl border-2 border-transparent focus:border-cyan-500 focus:ring-0 resize-none transition-colors duration-200"
          disabled={isLoading || isListening}
          rows={1}
        />
      </div>

      {browserSupportsSpeechRecognition && (
        <button
          type="button"
          onClick={handleMicClick}
          disabled={isLoading}
          className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full transition-colors duration-200 ${
            isListening 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-slate-600 hover:bg-slate-500'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
          aria-label={isListening ? "Stop recording" : "Start recording"}
        >
          {isListening ? (
            <StopCircleIcon className="w-6 h-6 text-white" />
          ) : (
            <MicrophoneIcon className="w-6 h-6 text-white" />
          )}
        </button>
      )}

      <button
        type="submit"
        disabled={isLoading || !text.trim()}
        className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-cyan-600 hover:bg-cyan-500 transition-colors duration-200 disabled:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Send message"
      >
        <SendIcon className="w-6 h-6 text-white" />
      </button>
    </form>
  );
};

export default InputBar;
