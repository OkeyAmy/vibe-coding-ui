"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Send } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { BuilderInterface } from "./builder-interface";

const NETWORKS = [
  { id: "solana", name: "Solana", icon: "◎" },
  { id: "base", name: "Base", icon: "🔵" },
  { id: "celo", name: "Celo", icon: "🌿" },
];

const MODELS = [
  { id: "gpt-5", name: "GPT-5" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro" },
  { id: "claude-4.5", name: "Claude 4.5" },
  { id: "kimi", name: "Kimi" },
];

const TAGLINE = "Build multi-chain dApps with AI";

export function ChatInterface() {
  const [prompt, setPrompt] = useState("");
  const [network, setNetwork] = useState("solana");
  const [model, setModel] = useState("gpt-5");
  const [isBuilding, setIsBuilding] = useState(false);

  const handleSend = () => {
    if (!prompt.trim()) return;
    setIsBuilding(true);
    setPrompt("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (isBuilding) {
    return (
      <BuilderInterface 
        network={network} 
        initialPrompt={prompt} 
        onBack={() => setIsBuilding(false)}
      />
    );
  }

  return (
    <div className="flex flex-col h-svh justify-between pt-24">
      <div className="pb-16 mt-auto relative z-10 container max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sentient text-balance">
            {TAGLINE}
          </h1>
        </div>

        <div 
          className="relative bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 shadow-2xl p-4 sm:p-6"
          style={{
            clipPath: "polygon(0 12px, 12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px))"
          }}
        >
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Create a token vesting contract..."
            className="w-full bg-transparent text-foreground placeholder:text-foreground/40 resize-none outline-none font-mono text-sm sm:text-base min-h-[80px] sm:min-h-[100px]"
            rows={3}
          />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4 pt-4 border-t border-zinc-800">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <Select value={network} onValueChange={setNetwork}>
                <SelectTrigger className="w-full sm:w-[180px] bg-zinc-800/50 border-zinc-700 focus:ring-primary/20">
                  <SelectValue placeholder="Network" />
                </SelectTrigger>
                <SelectContent className="z-[100]">
                  {NETWORKS.map((net) => (
                    <SelectItem key={net.id} value={net.id}>
                      <span className="flex items-center gap-2">
                        <span>{net.icon}</span>
                        <span>{net.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={model} onValueChange={setModel}>
                <SelectTrigger className="w-full sm:w-[180px] bg-zinc-800/50 border-zinc-700 focus:ring-primary/20">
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
            </div>

            <Button
              onClick={handleSend}
              disabled={!prompt.trim()}
              className="bg-primary hover:bg-primary/90 text-black font-mono font-medium disabled:opacity-50 disabled:cursor-not-allowed h-10 px-6 sm:ml-auto"
            >
              <Send className="w-4 h-4 mr-2" />
              Build
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
