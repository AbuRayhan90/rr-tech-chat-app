import axios from "axios";
import {
  Bot,
  Code,
  Code2,
  Info,
  Lightbulb,
  Mail,
  Menu,
  MessageSquare,
  Phone,
  Plus,
  Send,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const ChatComponent = () => {
  // --- State Management ---
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showDevInfo, setShowDevInfo] = useState(false); // New state for Developer Info Modal
  const [sessions, setSessions] = useState([
    { id: "1", title: "React Performance Optimization" },
    { id: "2", title: "Tailwind CSS Layout Tricks" },
  ]);

  const messagesEndRef = useRef(null);

  // --- Auto Scroll to Bottom ---
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // --- API Handlers (Axios) - UNTOUCHED ---
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    // 1. Update UI instantly
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // 2. Remember to change this to /webhook/ instead of /webhook-test/ when deploying!
      const n8nWebhookUrl =
        "https://n8n-f2ty.srv1670697.hstgr.cloud/webhook/my-ai-chatbot";

      const response = await axios.post(
        n8nWebhookUrl,
        {
          model: "",
          // If n8n expects "message", you might want to rename this key from "messages"
          messages: userMessage.content,
          sessionId: "session-1",

          // 3. Include the current userMessage if n8n expects it in the history array
          history: [...messages, userMessage].map((msg) => ({
            role: msg.role,
            content: msg.content,
          })),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      // 4. Safely parse the response whether n8n returns an Array or a raw Object
      const responseData = response.data;
      const n8nResponse =
        responseData[0]?.reply || // If n8n returns default array format
        responseData?.reply || // If n8n returns a clean JSON object via Webhook Response node
        responseData[0]?.output || // Common alternative AI node output
        responseData?.text || // নতুন যোগ করা হলো
        responseData[0]?.text || // নতুন যোগ করা হলো
        "You have reached the limit for this AI model. Please try again tomorrow or contact the developer for more information. Thank You! Stay with RR-Tech AI.";

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: n8nResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error communicating with AI API:", error);

      const errorMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Sorry, I encountered an error processing your request. Please check if your n8n workflow is active or listening.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const startNewChat = () => {
    setMessages([]);
  };

  return (
    <div className="flex h-screen w-full bg-[#131314] text-gray-200 overflow-hidden font-sans selection:bg-emerald-500/30">
      {/* --- DEVELOPER INFO MODAL --- */}
      {showDevInfo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#1e1e1e] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-600/20 to-teal-600/20 p-6 border-b border-white/5">
              <button
                onClick={() => setShowDevInfo(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-black/20 text-gray-400 hover:text-white hover:bg-black/40 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                  <Code2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    RR-Tech Developer
                  </h3>
                  <p className="text-emerald-400 text-sm font-medium">
                    Ai Automation Engineer & Frontend Developer
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">
                    Developer Name
                  </p>
                  <p className="text-gray-200 text-sm">MD ABU RAYHAN</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">
                    aburayhan9091@gmail.com
                  </p>
                  <a
                    href="mailto:contact@rrtech.com"
                    className="text-gray-200 text-sm hover:text-emerald-400 transition-colors"
                  >
                    contact@rrtech.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">WhatsApp</p>
                  <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-200 text-sm hover:text-emerald-400 transition-colors"
                  >
                    +880 17530-13491
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- SIDEBAR --- */}
      <div
        className={`${
          isSidebarOpen ? "w-72" : "w-0"
        } transition-all duration-300 ease-in-out bg-[#1e1e20] flex flex-col h-full border-r border-white/5 overflow-hidden md:relative absolute z-50 shadow-2xl`}
      >
        {/* Header / Brand */}
        <div className="p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-wide text-white">
            RR-Tech AI
          </span>
          <div className=" items-center justify-right ml-auto md:hidden">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
            >
              {isSidebarOpen ? (
                <Menu className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="px-3 pb-3">
          <button
            onClick={startNewChat}
            className="w-full flex items-center justify-between px-4 py-2.5 bg-emerald-600/10 border border-emerald-500/20 rounded-xl text-sm hover:bg-emerald-600/20 transition-all group shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-500 group-hover:text-emerald-400 transition-colors" />
              <span className="font-semibold text-emerald-500 group-hover:text-emerald-400 transition-colors">
                New chat
              </span>
            </div>
          </button>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar">
          <p className="text-[11px] font-bold text-gray-500 px-3 py-2 uppercase tracking-wider">
            Recent Workspaces
          </p>
          {sessions.map((session) => (
            <button
              key={session.id}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-gray-200 hover:bg-white/5 text-left truncate transition-all group"
            >
              <MessageSquare className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 transition-colors flex-shrink-0" />
              <span className="truncate font-medium">{session.title}</span>
            </button>
          ))}
        </div>

        {/* User Profile / Footer Section - Trigger for Dev Modal */}
        <div className="p-3 border-t border-white/5 bg-[#1e1e20]">
          <div
            onClick={() => setShowDevInfo(true)}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-all group"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center group-hover:ring-2 ring-emerald-500/50 transition-all">
              <Info className="w-4 h-4 text-gray-300 group-hover:text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-200 truncate group-hover:text-white transition-colors">
                Developer Info
              </p>
              <p className="text-xs text-emerald-500/80 font-medium truncate">
                RR-Tech Systems
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CHAT WINDOW --- */}
      <div className="flex-1 flex flex-col h-full relative bg-[#131314]">
        {/* Floating Header */}
        <header className="h-14 flex items-center px-4 justify-between sticky top-0 z-40 bg-[#131314]/80 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
            >
              {isSidebarOpen ? (
                <Menu className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
            <span className="font-bold text-lg bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              RR-Tech AI Model
            </span>
          </div>
        </header>

        {/* Message Feed Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {messages.length === 0 ? (
            /* Welcome / Zero State UI */
            <div className="h-full flex flex-col items-center justify-center max-w-3xl mx-auto px-4 text-center mt-12 md:mt-24 animate-in slide-in-from-bottom-4 duration-500">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-6 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.1)] ring-4 ring-white/5">
                <Bot className="w-8 h-8 text-emerald-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
                Welcome to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                  RR-Tech AI
                </span>
              </h2>
              <p className="text-gray-400 mb-10 font-medium text-lg max-w-xl">
                Your intelligent assistant for modern engineering. How can I
                help you build today?
              </p>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                <div
                  onClick={() =>
                    setInput(
                      "Write a clean custom React Hook for managing localStorage state.",
                    )
                  }
                  className="p-5 rounded-2xl bg-[#1e1e20] border border-white/5 text-left cursor-pointer hover:bg-[#252527] transition-all hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Code className="w-5 h-5 text-purple-400" />
                  </div>
                  <p className="text-base font-semibold text-gray-200 mb-1">
                    Write clean code
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Optimize a React Hook configuration for local storage.
                  </p>
                </div>

                <div
                  onClick={() =>
                    setInput(
                      "Explain dynamic component architecture inside modern single page apps.",
                    )
                  }
                  className="p-5 rounded-2xl bg-[#1e1e20] border border-white/5 text-left cursor-pointer hover:bg-[#252527] transition-all hover:border-teal-500/30 hover:shadow-lg hover:shadow-teal-500/5 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                  </div>
                  <p className="text-base font-semibold text-gray-200 mb-1">
                    Brainstorm architecture
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Explore hybrid rendering and design patterns.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Active Chat Thread */
            <div className="w-full max-w-4xl mx-auto px-4 py-8 space-y-8">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-4 p-1 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {/* AI Avatar */}
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0 shadow-md mt-1">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  )}

                  {/* Content Bubble */}
                  <div
                    className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-3.5 shadow-sm ${
                      msg.role === "user"
                        ? "bg-[#2b2d31] text-gray-100 border border-white/5 rounded-tr-sm"
                        : "bg-transparent text-gray-200"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <p className="text-xs text-emerald-500 font-bold tracking-wide uppercase mb-1.5">
                        RRTech AI
                      </p>
                    )}
                    <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </div>
                  </div>

                  {/* User Avatar */}
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center flex-shrink-0 shadow-md mt-1">
                      <User className="w-5 h-5 text-gray-300" />
                    </div>
                  )}
                </div>
              ))}

              {/* Loading State Skeleton */}
              {isLoading && (
                <div className="flex gap-4 p-1 justify-start">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-800 to-teal-900 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-5 h-5 text-emerald-400/50" />
                  </div>
                  <div className="flex-1 max-w-[75%]">
                    <p className="text-xs text-emerald-500 font-bold tracking-wide uppercase mb-1.5">
                      RR-Tech AI
                    </p>
                    <div className="space-y-3 mt-3">
                      <div className="h-4 bg-[#2b2d31] rounded-md w-[40%] animate-pulse"></div>
                      <div className="h-4 bg-[#2b2d31] rounded-md w-[75%] animate-pulse"></div>
                      <div className="h-4 bg-[#2b2d31] rounded-md w-[60%] animate-pulse"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} className="h-2" />
            </div>
          )}
        </div>

        {/* Input Bar Section */}
        <div className="p-4 bg-gradient-to-t from-[#131314] via-[#131314] to-transparent">
          <form
            onSubmit={handleSendMessage}
            className="max-w-4xl mx-auto relative"
          >
            <div className="relative flex items-end w-full bg-[#1e1e20] border border-white/10 rounded-3xl focus-within:border-emerald-500/50 focus-within:ring-4 focus-within:ring-emerald-500/10 transition-all shadow-xl px-4 py-3">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                  }
                }}
                placeholder="Message to RR-Tech AI..."
                className="w-full bg-transparent border-0 outline-none focus:outline-none focus:ring-0 text-gray-100 placeholder-gray-500 pr-12 text-base py-1.5 resize-none max-h-32 custom-scrollbar"
                disabled={isLoading}
                rows={1}
                style={{ minHeight: "44px" }}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className={`absolute right-3 bottom-3 p-2.5 rounded-2xl transition-all flex items-center justify-center ${
                  input.trim() && !isLoading
                    ? "bg-emerald-500 text-white hover:bg-emerald-400 hover:scale-105 shadow-md shadow-emerald-500/20"
                    : "bg-white/5 text-gray-500 cursor-not-allowed"
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-center text-gray-500 mt-3 tracking-wide">
              RR-Tech AI can make mistakes. Consider verifying important
              information.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
