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
  tool?: string;
  sources?: { name: string; relevance: number }[];
}

const ChatLayout = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedTool, setSelectedTool] = useState("memoryvault");
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    setIsDark(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    // Update DOM immediately before state
    if (newTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    setIsDark(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <div className="flex h-screen w-full bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Sidebar (260px) */}
      <Sidebar />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col animate-bg-gradient">
        {/* Header Bar */}
        <ChatHeader isDark={isDark} onToggleTheme={toggleTheme} />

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
