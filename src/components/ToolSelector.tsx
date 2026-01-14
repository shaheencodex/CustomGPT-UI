import { Globe, Database, Brain } from "lucide-react";

interface Tool {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  colorClass: string;
  colorHex: string;
}

const tools: Tool[] = [
  {
    id: "webcrawler",
    name: "WebCrawler",
    icon: <Globe className="w-4 h-4" />,
    description: "Fetch live data from the web",
    colorClass: "bg-blue-500",
    colorHex: "#3b82f6",
  },
  {
    id: "memoryvault",
    name: "MemoryVault",
    icon: <Database className="w-4 h-4" />,
    description: "Search your stored documents",
    colorClass: "bg-purple-500",
    colorHex: "#a855f7",
  },
  {
    id: "mistralmind",
    name: "MistralMind",
    icon: <Brain className="w-4 h-4" />,
    description: "Pure AI reasoning power",
    colorClass: "bg-emerald-500",
    colorHex: "#10b981",
  },
];

interface ToolSelectorProps {
  selectedTool: string;
  onToolChange: (toolId: string) => void;
}

const ToolSelector = ({ selectedTool, onToolChange }: ToolSelectorProps) => {
  return (
    <div className="flex items-center gap-2 mb-3">
      {tools.map((tool) => {
        const isActive = selectedTool === tool.id;

        return (
          <button
            key={tool.id}
            onClick={() => onToolChange(tool.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200
              ${
                isActive
                  ? "border-transparent shadow-md scale-100"
                  : "border-zinc-200 dark:border-zinc-700 hover:scale-105"
              }
            `}
            style={{
              backgroundColor: isActive ? tool.colorHex : "transparent",
            }}
          >
            <span
              className={
                isActive ? "text-white" : "text-zinc-600 dark:text-zinc-400"
              }
            >
              {tool.icon}
            </span>
            <span
              className={`text-sm font-medium ${
                isActive ? "text-white" : "text-zinc-700 dark:text-zinc-300"
              }`}
            >
              {tool.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ToolSelector;
