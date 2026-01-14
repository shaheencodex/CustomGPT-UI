import { useState } from "react";
import { Send, Paperclip } from "lucide-react";
import ToolSelector from "./ToolSelector";

interface ChatInputProps {
  selectedTool: string;
  setSelectedTool: (tool: string) => void;
  onSendMessage: (message: any) => void;
}

const ChatInput = ({
  selectedTool,
  setSelectedTool,
  onSendMessage,
}: ChatInputProps) => {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user" as const,
      content: input,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    onSendMessage(userMessage);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant" as const,
        content:
          "This is a placeholder response. Integration with backend will enable real responses.",
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        tool: selectedTool,
        sources: [{ name: "example.pdf", relevance: 95 }],
      };
      onSendMessage(aiMessage);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Tool Selector */}
        <ToolSelector
          selectedTool={selectedTool}
          onToolChange={setSelectedTool}
        />

        {/* Input Box */}
        <div className="flex items-end gap-3 p-4 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 focus-within:border-purple-500 dark:focus-within:border-purple-500 transition-colors">
          {/* Attachment Button */}
          <button className="p-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
            <Paperclip className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
          </button>

          {/* Text Input */}
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything..."
            disabled={isLoading}
            rows={1}
            className="flex-1 bg-transparent resize-none outline-none text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-500 max-h-32"
          />

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`
              p-3 rounded-xl transition-all duration-200
              ${
                input.trim() && !isLoading
                  ? "bg-purple-500 hover:bg-purple-600 text-white hover:scale-105"
                  : "bg-zinc-300 dark:bg-zinc-700 text-zinc-500 cursor-not-allowed"
              }
            `}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Smart Suggestions */}
        <div className="mt-3 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <span>💡 Try asking:</span>
          <button className="hover:text-purple-500 transition-colors">
            "Summarize my documents"
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
