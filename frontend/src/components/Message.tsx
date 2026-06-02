import React from 'react';
import { ChatMessage } from '../services/api';

interface MessageProps {
  message: ChatMessage;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex mb-4 animate-slide-up ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
          isUser
            ? 'bg-primary text-white rounded-br-none'
            : 'bg-light text-dark rounded-bl-none border border-gray-200'
        }`}
      >
        <p className="text-sm md:text-base leading-relaxed">{message.content}</p>
      </div>
    </div>
  );
};
