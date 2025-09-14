import React from 'react';
import { SparklesIcon } from './Icons';

const WelcomeMessage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
      <SparklesIcon className="w-16 h-16 mb-4 text-cyan-400" />
      <h2 className="text-3xl font-bold text-slate-200 mb-2">Welcome to SpeakUp AI Coach!</h2>
      <p className="max-w-md">I'm here to help you practice English. Start a conversation by typing or using the microphone.</p>
      <p className="max-w-md mt-2">Let's talk! How was your day today?</p>
    </div>
  );
};

export default WelcomeMessage;
