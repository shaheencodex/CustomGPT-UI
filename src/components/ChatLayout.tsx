import { useState } from "react";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  tool?: string;
  sources?: { name: string; relevance: number }[];
}

const ChatLayout = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedTool, setSelectedTool] = useState("memoryvault");

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-zinc-950">
      {/* Header Bar */}
      <ChatHeader />

      {/* Messages Area */}
      <ChatMessages messages={messages} />

      {/* Input Area */}
      <ChatInput
        selectedTool={selectedTool}
        setSelectedTool={setSelectedTool}
        onSendMessage={(msg) => setMessages([...messages, msg])}
      />
    </div>
  );
};

export default ChatLayout;
