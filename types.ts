export enum MessageSender {
  USER = 'user',
  AI = 'ai',
}

export interface AIMessageContent {
  reply: string;
  correction: string;
  explanation: string;
  follow_up: string;
}

export interface Message {
  id: string;
  sender: MessageSender;
  text: string;
  aiContent?: AIMessageContent;
}
