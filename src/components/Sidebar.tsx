import {
  Plus,
  MessageSquare,
  Brain,
  FileText,
  User,
  Settings as SettingsIcon,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

interface ChatHistory {
  id: string;
  title: string;
  timestamp: string;
}

const Sidebar = () => {
  const [chatHistory] = useState<ChatHistory[]>([
    { id: "1", title: "Previous 1", timestamp: "2 hours ago" },
    { id: "2", title: "Previous 2", timestamp: "Yesterday" },
    { id: "3", title: "Previous 3", timestamp: "3 days ago" },
  ]);

  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <aside className="w-[260px] bg-zinc-50 dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col h-screen">
      {/* Logo Section */}
      <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 px-2">
          <div className="relative">
            <Brain className="w-6 h-6 text-blue-500" />
            <Sparkles className="w-3 h-3 text-green-400 absolute -top-1 -right-1 animate-pulse" />
          </div>
          <span className="text-lg font-bold bg-gradient-to-r from-[#0B62F6] via-[#00976D] to-[#00A444] bg-clip-text text-transparent">
            CustomGPT
          </span>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#0B62F6] via-[#00976D] to-[#00A444] text-white transition-all duration-200 font-medium shadow-sm hover:shadow-md transform hover:scale-[1.02]">
          <Plus className="w-5 h-5" />
          New Chat
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-4 custom-scrollbar">
        <div className="mb-2">
          <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider px-2 mb-2">
            Chat History
          </h3>
          <div className="space-y-1">
            {chatHistory.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveChat(chat.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200
                  ${
                    activeChat === chat.id
                      ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-sm"
                      : "hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-zinc-700 dark:text-zinc-300"
                  }
                `}
              >
                <MessageSquare className="w-4 h-4 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{chat.title}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {chat.timestamp}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Memories Section */}
        <button
          onClick={() =>
            setActiveSection(activeSection === "memories" ? null : "memories")
          }
          className={`
            w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200 mt-4
            ${
              activeSection === "memories"
                ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                : "hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
            }
          `}
        >
          <Brain className="w-4 h-4" />
          <span className="text-sm font-medium">Memories</span>
        </button>

        {/* Documents Section */}
        <button
          onClick={() =>
            setActiveSection(activeSection === "documents" ? null : "documents")
          }
          className={`
            w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200 mt-1
            ${
              activeSection === "documents"
                ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                : "hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
            }
          `}
        >
          <FileText className="w-4 h-4" />
          <span className="text-sm font-medium">Documents</span>
        </button>
      </div>

      {/* Bottom Section - Settings & User Profile */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
        {/* Settings */}
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-all duration-200 hover:scale-[1.02]">
          <SettingsIcon className="w-4 h-4" />
          <span className="text-sm font-medium">Settings</span>
        </button>

        {/* User Profile */}
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-all duration-200 hover:scale-[1.02]">
          <User className="w-4 h-4" />
          <span className="text-sm font-medium">User Profile</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
