"use client";

import { useState } from "react";
import { BuilderInterface } from "./builder-interface";
import { ChatInput } from "./chat-input";

const TAGLINE = "Build multi-chain dApps with AI";

export function ChatInterface() {
  const [isBuilding, setIsBuilding] = useState(false);
  const [initialData, setInitialData] = useState({ prompt: "", network: "solana", model: "gpt-5" });

  const handleSend = (prompt: string, network: string, model: string) => {
    setInitialData({ prompt, network, model });
    setIsBuilding(true);
  };

  if (isBuilding) {
    return (
      <BuilderInterface 
        network={initialData.network} 
        initialPrompt={initialData.prompt} 
        onBack={() => setIsBuilding(false)}
      />
    );
  }

  return (
    <div className="flex flex-col h-svh justify-between pt-24">
      <div className="pb-16 mt-auto relative z-10 container max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sentient text-balance drop-shadow-2xl">
            {TAGLINE}
          </h1>
        </div>

        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}
