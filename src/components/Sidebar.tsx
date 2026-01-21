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
    <aside className="w-[260px] bg-zinc-900 border-r border-zinc-800 flex flex-col h-screen">
      {/* Logo */}
      <div className="p-4 border-b border-zinc-800">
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

      {/* New Chat */}
      <div className="p-4">
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#0B62F6] via-[#00976D] to-[#00A444] text-white font-medium shadow hover:scale-[1.02]">
          <Plus className="w-5 h-5" />
          New Chat
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-4">
        <h3 className="text-xs font-semibold text-zinc-400 uppercase px-2 mb-2">
          Chat History
        </h3>

        {chatHistory.map((chat) => (
          <button
            key={chat.id}
            onClick={() => setActiveChat(chat.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition
              ${
                activeChat === chat.id
                  ? "bg-blue-900/30 text-blue-300"
                  : "hover:bg-zinc-800 text-zinc-300"
              }`}
          >
            <MessageSquare className="w-4 h-4" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{chat.title}</p>
              <p className="text-xs text-zinc-400">{chat.timestamp}</p>
            </div>
          </button>
        ))}

        {/* Memories */}
        <button
          onClick={() =>
            setActiveSection(activeSection === "memories" ? null : "memories")
          }
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mt-4 transition
            ${
              activeSection === "memories"
                ? "bg-zinc-800 text-white"
                : "hover:bg-zinc-800 text-zinc-300"
            }`}
        >
          <Brain className="w-4 h-4" />
          <span className="text-sm font-medium">Memories</span>
        </button>

        {/* Documents */}
        <button
          onClick={() =>
            setActiveSection(activeSection === "documents" ? null : "documents")
          }
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mt-1 transition
            ${
              activeSection === "documents"
                ? "bg-zinc-800 text-white"
                : "hover:bg-zinc-800 text-zinc-300"
            }`}
        >
          <FileText className="w-4 h-4" />
          <span className="text-sm font-medium">Documents</span>
        </button>
      </div>

      {/* Bottom */}
      <div className="border-t border-zinc-800 p-4 space-y-2">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300">
          <SettingsIcon className="w-4 h-4" />
          Settings
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300">
          <User className="w-4 h-4" />
          User Profile
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
