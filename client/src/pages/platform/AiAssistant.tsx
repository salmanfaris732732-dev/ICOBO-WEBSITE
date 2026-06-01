import { useState, useRef, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  Zap, Send, Loader2, Trash2, Bot, User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Streamdown } from "streamdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}

const QUICK_PROMPTS = [
  "What are the current LME copper prices and forecast?",
  "Analyze the best suppliers for HMS 1&2 scrap in the UK",
  "Generate a market overview for aluminium alloys",
  "What are the shipping costs from Felixstowe to Jebel Ali?",
  "Recommend optimal inventory levels for Q2 2026",
  "Summarize today's metal market movements",
];

export default function AiAssistant() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).slice(2)}`);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: history } = trpc.platform.ai.history.useQuery({ sessionId });

  // Load history on mount
  useEffect(() => {
    if (history && messages.length === 0) {
      const loaded: Message[] = history.map((h) => ({
        role: h.role as "user" | "assistant",
        content: h.content,
        timestamp: new Date(h.createdAt),
      }));
      setMessages(loaded);
    }
  }, [history]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const chatMutation = trpc.platform.ai.chat.useMutation({
    onSuccess: (data) => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response, timestamp: new Date() },
      ]);
    },
  });

  const handleClear = () => {
    setMessages([]);
  };

  const handleSend = () => {
    if (!input.trim() || chatMutation.isPending) return;
    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage, timestamp: new Date() },
    ]);
    chatMutation.mutate({ sessionId, message: userMessage });
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: prompt, timestamp: new Date() },
    ]);
    chatMutation.mutate({ sessionId, message: prompt });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#1e2a3a]">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Zap size={24} className="text-[#00e676]" />
            Icobo AI Assistant
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Your intelligent business assistant — ask about markets, suppliers, logistics, and more
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClear}
          disabled={false}
          className="text-gray-400 hover:text-red-400"
        >
          <Trash2 size={16} className="mr-1" /> Clear Chat
        </Button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-16 h-16 bg-[#00e676]/10 flex items-center justify-center mb-4">
              <Zap size={32} className="text-[#00e676]" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">
              How can I help you today?
            </h2>
            <p className="text-gray-400 text-sm text-center max-w-md mb-8">
              I'm your AI-powered business assistant. Ask me about commodity prices,
              supplier recommendations, market analysis, logistics, and more.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-2xl w-full">
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickPrompt(prompt)}
                  className="p-3 bg-[#0d1117] border border-[#1e2a3a] text-left text-sm text-gray-300 hover:border-[#00e676]/30 hover:text-white transition-all"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 bg-[#00e676]/10 flex items-center justify-center shrink-0 mt-1">
                  <Bot size={16} className="text-[#00e676]" />
                </div>
              )}
              <div
                className={`max-w-[75%] p-4 ${
                  msg.role === "user"
                    ? "bg-[#00e676]/10 border border-[#00e676]/20 text-white"
                    : "bg-[#0d1117] border border-[#1e2a3a] text-gray-200"
                }`}
              >
                {msg.role === "assistant" ? (
                  <div className="prose prose-invert prose-sm max-w-none prose-p:text-gray-300 prose-li:text-gray-300 prose-headings:text-white prose-strong:text-[#00e676]">
                    <Streamdown>{msg.content}</Streamdown>
                  </div>
                ) : (
                  <p className="text-sm">{msg.content}</p>
                )}
                {msg.timestamp && (
                  <p className="text-xs text-gray-500 mt-2">
                    {msg.timestamp.toLocaleTimeString()}
                  </p>
                )}
              </div>
              {msg.role === "user" && (
                <div className="w-8 h-8 bg-blue-500/10 flex items-center justify-center shrink-0 mt-1">
                  <User size={16} className="text-blue-400" />
                </div>
              )}
            </div>
          ))
        )}

        {chatMutation.isPending && (
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-[#00e676]/10 flex items-center justify-center shrink-0">
              <Bot size={16} className="text-[#00e676]" />
            </div>
            <div className="bg-[#0d1117] border border-[#1e2a3a] p-4">
              <div className="flex items-center gap-2">
                <Loader2 size={16} className="text-[#00e676] animate-spin" />
                <span className="text-sm text-gray-400">Icobo AI is thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="pt-4 border-t border-[#1e2a3a]">
        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Ask Icobo AI anything about your business..."
            className="flex-1 bg-[#0d1117] border border-[#1e2a3a] text-white px-4 py-3 text-sm focus:border-[#00e676] outline-none"
            disabled={chatMutation.isPending}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || chatMutation.isPending}
            className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90 px-6"
          >
            <Send size={16} />
          </Button>
        </div>
        <p className="text-xs text-gray-600 mt-2 text-center">
          Icobo AI provides market insights and business recommendations. Always verify critical decisions.
        </p>
      </div>
    </div>
  );
}
