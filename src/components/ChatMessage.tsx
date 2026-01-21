import { User, Bot, FileText, Database } from "lucide-react";

interface Source {
  name: string;
  relevance: number;
}

interface MessageProps {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  tool?: string;
  sources?: Source[];
}

const ChatMessage = ({
  role,
  content,
  timestamp,
  tool,
  sources,
}: MessageProps) => {
  const isUser = role === "user";

  return (
    <div className={`flex gap-4 p-6 ${isUser ? "bg-zinc-900" : "bg-zinc-950"}`}>
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
          ${isUser ? "bg-blue-500" : "bg-green-500"}
        `}
      >
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-2">
          <span className="font-semibold text-zinc-100">
            {isUser ? "You" : "CustomGPT"}
          </span>
          <span className="text-sm text-zinc-400">{timestamp}</span>
        </div>

        {/* Tool indicator */}
        {!isUser && tool && (
          <div className="flex items-center gap-2 mb-3 text-sm text-green-400">
            <Database className="w-4 h-4" />
            <span>Using: {tool}</span>
          </div>
        )}

        {/* Message */}
        <div className="text-zinc-300 leading-relaxed">{content}</div>

        {/* Sources */}
        {sources && sources.length > 0 && (
          <div className="mt-4 space-y-2">
            {sources.map((source, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg bg-zinc-800 border border-zinc-700"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-zinc-400" />
                  <span className="text-sm text-zinc-300">{source.name}</span>
                </div>
                <span className="text-xs text-zinc-400">
                  Relevance: {source.relevance}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
