const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-2 p-6">
      <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
        <Bot className="w-5 h-5 text-white" />
      </div>
      <div className="flex gap-1">
        <div
          className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
          style={{ animationDelay: "0ms" }}
        />
        <div
          className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
          style={{ animationDelay: "150ms" }}
        />
        <div
          className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
          style={{ animationDelay: "300ms" }}
        />
      </div>
      <span className="text-sm text-zinc-500 dark:text-zinc-400">
        CustomGPT is thinking...
      </span>
    </div>
  );
};

export default TypingIndicator;
import { Bot } from 'lucide-react';