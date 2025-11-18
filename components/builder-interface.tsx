"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Send, ArrowLeft } from 'lucide-react';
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
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "I'll help you build a dApp on " + network + ". Let me start analyzing your request...",
    },
  ]);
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

    setMessages([...messages, userMessage]);
    setPrompt("");

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I'll update the smart contract based on your feedback...",
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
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
      <div className="border-b border-zinc-800 px-4 py-3 flex items-center justify-between bg-zinc-900/50">
        <Button
          onClick={onBack}
          variant="outline"
          size="sm"
          className="gap-2 font-mono"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <span className="text-xs text-foreground/60 font-mono">Vibe Coding on {network}</span>
      </div>

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden gap-6 px-6 py-6">
        {/* Left panel - Chat & Actions */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Messages area with file edits and AI actions */}
          <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-2">
            <FileEditsPanel fileEdits={fileEdits} onToggleExpand={toggleFileExpand} />
            <AIActionsPanel actions={aiActions} onToggleExpand={toggleActionExpand} />
            <ChatMessages messages={messages} isLoading={isLoading} />
          </div>

          {/* Input area */}
          <div
            className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 p-4"
            style={{
              clipPath: "polygon(0 8px, 8px 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)"
            }}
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
              placeholder="Tell the AI what to change..."
              className="w-full bg-transparent text-foreground placeholder:text-foreground/40 resize-none outline-none font-mono text-sm min-h-[60px]"
            />

            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-zinc-800">
              <Select value={model} onValueChange={setModel}>
                <SelectTrigger className="w-[160px] bg-zinc-800/50 border-zinc-700 focus:ring-primary/20 h-9">
                  <SelectValue placeholder="Model" />
                </SelectTrigger>
                <SelectContent className="z-[100]">
                  {MODELS.map((m) => (
                    <SelectItem key={m.id} value={m.id}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                onClick={handleSend}
                disabled={!prompt.trim()}
                className="ml-auto bg-primary hover:bg-primary/90 text-black font-mono font-medium h-9 px-4"
              >
                <Send className="w-4 h-4 mr-2" />
                Send
              </Button>
            </div>
          </div>
        </div>

        {/* Right panel - Preview/Code */}
        <CodePreviewPanel activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
