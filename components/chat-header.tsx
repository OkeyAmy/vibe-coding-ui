"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import { useState } from "react";
import { AuthModal } from "./auth-modal";

export function ChatHeader() {
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <>
      <div className="fixed z-50 pt-6 md:pt-8 top-0 left-0 w-full">
        <header className="flex items-center justify-between container max-w-6xl mx-auto px-4">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <Logo className="w-[100px] md:w-[120px]" />
          </Link>
          <Button
            onClick={() => setAuthModalOpen(true)}
            className="bg-primary hover:bg-primary/90 text-black font-mono font-medium text-sm px-6"
          >
            Sign In
          </Button>
        </header>
      </div>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </>
  );
}
