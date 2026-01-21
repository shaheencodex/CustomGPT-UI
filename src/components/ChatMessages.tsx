import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import ChatMessage from "./ChatMessage";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  tool?: string;
  sources?: { name: string; relevance: number }[];
}

interface ChatMessagesProps {
  messages: Message[];
}

const ChatMessages = ({ messages }: ChatMessagesProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-zinc-50 dark:bg-zinc-950">
      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center px-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0B62F6] via-[#00976D] to-[#00A444] flex items-center justify-center mb-6 shadow-lg shadow-violet-500/25">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-2">
            How can I help you today?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-md mb-8">
            Ask me anything. I can search the web, access your documents, or
            provide insights.
          </p>

          {/* Suggestion Pills */}
        </div>
      ) : (
        <div className="max-w-3xl mx-auto py-8 px-4">
          <div className="space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} {...message} />
            ))}
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatMessages;
