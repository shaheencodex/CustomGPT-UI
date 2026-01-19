import { useState } from "react";
import Sidebar from "./Sidebar";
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
    <div className="flex h-screen bg-white dark:bg-zinc-950">
      {/* Sidebar (260px) */}
      <Sidebar />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col animate-bg-gradient">
        {/* Header Bar */}
        <ChatHeader />

        {/* Messages Area (Scrollable) */}
        <ChatMessages messages={messages} />

        {/* Input Area */}
        <ChatInput
          selectedTool={selectedTool}
          setSelectedTool={setSelectedTool}
          onSendMessage={(msg) => setMessages([...messages, msg])}
        />
      </div>
    </div>
  );
};

export default ChatLayout;
