"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Send, ArrowLeft, Sparkles } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { FileEditsPanel } from "./file-edits-panel";
import { AIActionsPanel } from "./ai-actions-panel";
import { ChatMessages } from "./chat-messages";
import { CodePreviewPanel } from "./code-preview-panel";

const MODELS = [
  { id: "gpt-5", name: "GPT-5" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro" },
  { id: "claude-4.5", name: "Claude 4.5" },
  { id: "kimi", name: "Kimi" },
];

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface FileEdit {
  id: string;
  name: string;
  type: "create" | "edit" | "delete";
  changes: number;
  isExpanded: boolean;
}

interface AIAction {
  id: string;
  title: string;
  status: "pending" | "in-progress" | "done";
  details: string;
  isExpanded: boolean;
}

export function BuilderInterface({ network, initialPrompt, onBack }: { network: string; initialPrompt: string; onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  
  useEffect(() => {
    const initialMessages: Message[] = [];
    if (initialPrompt) {
      initialMessages.push({
        id: "0",
        role: "user",
        content: initialPrompt,
      });
    }
    initialMessages.push({
      id: "1",
      role: "assistant",
      content: "I'll help you build a dApp on " + network + ". Let me start analyzing your request...",
    });
    setMessages(initialMessages);
  }, [initialPrompt, network]);

  const [model, setModel] = useState("gpt-5");
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");

  const [fileEdits, setFileEdits] = useState<FileEdit[]>([
    {
      id: "1",
      name: "contracts/Token.sol",
      type: "create",
      changes: 127,
      isExpanded: false,
    },
    {
      id: "2",
      name: "pages/deploy.tsx",
      type: "create",
      changes: 89,
      isExpanded: false,
    },
  ]);

  const [aiActions, setAiActions] = useState<AIAction[]>([
    {
      id: "1",
      title: "Analyzing smart contract requirements",
      status: "done",
      details: "Parsed token specifications and constraints",
      isExpanded: false,
    },
    {
      id: "2",
      title: "Generating contract code",
      status: "in-progress",
      details: "Writing Solidity smart contract with security best practices",
      isExpanded: false,
    },
  ]);

  const handleSend = () => {
    if (!prompt.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: prompt,
    };

    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setIsLoading(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I'll update the smart contract based on your feedback...",
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const toggleFileExpand = (id: string) => {
    setFileEdits((prev) =>
      prev.map((file) =>
        file.id === id ? { ...file, isExpanded: !file.isExpanded } : file
      )
    );
  };

  const toggleActionExpand = (id: string) => {
    setAiActions((prev) =>
      prev.map((action) =>
        action.id === id ? { ...action, isExpanded: !action.isExpanded } : action
      )
    );
  };

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden">
      {/* Top bar - minimal, no header needed */}
      <div className="border-b border-zinc-800 px-4 py-3 flex items-center justify-between bg-zinc-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <Button
            onClick={onBack}
            variant="ghost"
            size="sm"
            className="gap-2 font-mono text-foreground/60 hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="h-4 w-px bg-zinc-800" />
          <span className="text-xs text-foreground/60 font-mono flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-primary" />
            Vibe Coding on <span className="text-foreground">{network}</span>
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <Select value={model} onValueChange={setModel}>
            <SelectTrigger className="w-[140px] bg-zinc-900 border-zinc-800 h-8 text-xs font-mono">
              <SelectValue placeholder="Model" />
            </SelectTrigger>
            <SelectContent>
              {MODELS.map((m) => (
                <SelectItem key={m.id} value={m.id} className="text-xs font-mono">
                  {m.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel - Chat & Actions */}
        <div className="w-[400px] flex flex-col border-r border-zinc-800 bg-black/50 backdrop-blur-xl">
          {/* Messages area with file edits and AI actions */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
            <ChatMessages messages={messages} isLoading={isLoading} />
            
            {/* Moved panels to be part of the flow or at the bottom */}
            <div className="space-y-3 pt-4 border-t border-zinc-800/50">
              <AIActionsPanel actions={aiActions} onToggleExpand={toggleActionExpand} />
              <FileEditsPanel fileEdits={fileEdits} onToggleExpand={toggleFileExpand} />
            </div>
          </div>

          {/* Input area */}
          <div className="p-4 border-t border-zinc-800 bg-zinc-900/30">
            <div
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 focus-within:ring-1 focus-within:ring-primary/50 transition-all"
            >
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Type a message to vibe..."
                className="w-full bg-transparent text-foreground placeholder:text-foreground/40 resize-none outline-none font-mono text-sm min-h-[40px] max-h-[120px]"
              />
              <div className="flex justify-end mt-2">
                <Button
                  onClick={handleSend}
                  disabled={!prompt.trim()}
                  size="icon"
                  className="h-8 w-8 bg-primary text-black hover:bg-primary/90 rounded-lg"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel - Preview/Code */}
        <div className="flex-1 flex flex-col bg-zinc-950">
          <CodePreviewPanel activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </div>
    </div>
  );
}
