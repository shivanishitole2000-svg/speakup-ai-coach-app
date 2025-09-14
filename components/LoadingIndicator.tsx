import React from 'react';
import { SparklesIcon } from './Icons';

const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex items-end">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center mr-3">
        <SparklesIcon className="w-6 h-6 text-cyan-300" />
      </div>
      <div className="bg-slate-700 rounded-2xl rounded-bl-none px-4 py-3">
        <div className="flex items-center space-x-1">
            <span className="text-slate-400">Thinking</span>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
