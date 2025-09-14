import React from 'react';
import { Message, MessageSender } from '../types';
import { UserIcon, SparklesIcon, CorrectionIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === MessageSender.USER;
  const aiContent = message.aiContent;

  const containerClasses = isUser
    ? 'flex items-end justify-end'
    : 'flex items-end';

  const bubbleClasses = isUser
    ? 'bg-cyan-600 rounded-2xl rounded-br-none'
    : 'bg-slate-700 rounded-2xl rounded-bl-none';

  return (
    <div className={containerClasses}>
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center mr-3 mb-2">
          <SparklesIcon className="w-6 h-6 text-cyan-300" />
        </div>
      )}
      <div className="flex flex-col max-w-lg">
        <div className={`px-4 py-3 text-white shadow-md ${bubbleClasses}`}>
          <p className="text-base">{isUser ? message.text : message.aiContent?.reply}</p>
          {!isUser && aiContent?.correction && (
            <div className="mt-3 pt-3 border-t border-slate-600/50">
              <div className="flex items-start text-sm text-yellow-300">
                <CorrectionIcon className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">" {aiContent.correction} "</p>
                  <p className="text-yellow-200/80 italic mt-1">{aiContent.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>
        {!isUser && (
           <p className="mt-2 text-base text-slate-300 pl-2">{message.aiContent?.follow_up}</p>
        )}
      </div>
      {isUser && (
         <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center ml-3 mb-2">
          <UserIcon className="w-6 h-6 text-slate-300" />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
