'use client'

import { ChatInterface } from "@/components/chat-interface";
import { AnimatedBackground } from "@/components/animated-background";

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      {/* Removed ChatHeader from here to control it within ChatInterface */}
      <ChatInterface />
    </>
  );
}
