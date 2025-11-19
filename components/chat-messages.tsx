"use client";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  return (
    <div className="space-y-6">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex flex-col ${message.role === "user" ? "items-end" : "items-start"}`}
        >
          <span className="text-[10px] font-mono text-foreground/40 mb-1 px-1">
            {message.role === "user" ? "You" : "AI"}
          </span>
          <div
            className={`max-w-[90%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              message.role === "user"
                ? "bg-zinc-800 text-foreground rounded-tr-sm"
                : "bg-transparent text-foreground/90 border border-zinc-800 rounded-tl-sm"
            }`}
          >
            {message.content}
          </div>
        </div>
      ))}

      {isLoading && (
        <div className="flex flex-col items-start">
          <span className="text-[10px] font-mono text-foreground/40 mb-1 px-1">AI</span>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-100" />
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-200" />
            </div>
            <span className="text-xs text-foreground/50 font-mono ml-2">Vibing...</span>
          </div>
        </div>
      )}
    </div>
  );
}
