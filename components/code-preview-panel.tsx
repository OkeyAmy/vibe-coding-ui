"use client";

import { Button } from "./ui/button";
import { Code, Eye } from 'lucide-react';

interface CodePreviewPanelProps {
  activeTab: "preview" | "code";
  onTabChange: (tab: "preview" | "code") => void;
}

export function CodePreviewPanel({ activeTab, onTabChange }: CodePreviewPanelProps) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-zinc-900/50 border border-zinc-800 rounded-lg">
      {/* Tab Controls */}
      <div className="border-b border-zinc-800 px-4 py-3 flex items-center gap-2 bg-zinc-800/30">
        <Button
          variant={activeTab === "preview" ? "default" : "outline"}
          onClick={() => onTabChange("preview")}
          className="gap-2 font-mono"
          size="sm"
        >
          <Eye className="w-4 h-4" />
          Preview
        </Button>
        <Button
          variant={activeTab === "code" ? "default" : "outline"}
          onClick={() => onTabChange("code")}
          className="gap-2 font-mono"
          size="sm"
        >
          <Code className="w-4 h-4" />
          Code
        </Button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto p-6 bg-zinc-950/50">
        {activeTab === "preview" ? (
          <div className="space-y-4">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded p-4">
              <h3 className="text-sm font-mono text-primary mb-2">Preview</h3>
              <p className="text-xs text-foreground/60 font-mono">
                Your dApp preview will render here as the AI generates code...
              </p>
            </div>
          </div>
        ) : (
          <pre className="text-xs text-foreground/70 font-mono whitespace-pre-wrap break-words">
            <code>{`// Auto-generated smart contract code
// Built with AI

pragma solidity ^0.8.20;

contract DApp {
  // Your smart contract logic here
  
  function deploy() public {
    // Deployment logic
  }
}`}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
