import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const ChatLayout = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedTool, setSelectedTool] = useState("memoryvault");

  return (
    <div className="flex h-screen w-full bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <ChatHeader />

        <ChatMessages messages={messages} />

        <ChatInput
          selectedTool={selectedTool}
          setSelectedTool={setSelectedTool}
          onSendMessage={(msg) => setMessages((prev) => [...prev, msg])}
        />
      </div>
    </div>
  );
};

export default ChatLayout;
