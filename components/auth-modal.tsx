"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { X, Wallet, Github, Mail } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[v0] Auth submission:", { mode, email });
  };

  const handleWalletConnect = () => {
    console.log("[v0] Wallet connect clicked");
  };

  const handleGoogleAuth = () => {
    console.log("[v0] Google auth clicked");
  };

  const handleGithubAuth = () => {
    console.log("[v0] GitHub auth clicked");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-zinc-900/95 backdrop-blur-xl border-zinc-800">
        <DialogHeader>
          <DialogTitle className="text-2xl font-sentient">
            {mode === "signin" ? "Welcome back" : "Create account"}
          </DialogTitle>
          <DialogDescription className="font-mono text-sm text-foreground/60">
            {mode === "signin"
              ? "Sign in to deploy dApps across chains"
              : "Sign up to start building onchain"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <Button
            onClick={handleWalletConnect}
            variant="outline"
            className="w-full bg-zinc-800/50 border-zinc-700 hover:bg-zinc-800 font-mono"
          >
            <Wallet className="w-4 h-4 mr-2" />
            Connect Wallet
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-900 px-2 text-foreground/40 font-mono">
                Or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={handleGoogleAuth}
              variant="outline"
              className="bg-zinc-800/50 border-zinc-700 hover:bg-zinc-800 font-mono"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </Button>

            <Button
              onClick={handleGithubAuth}
              variant="outline"
              className="bg-zinc-800/50 border-zinc-700 hover:bg-zinc-800 font-mono"
            >
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-900 px-2 text-foreground/40 font-mono">
                Or with email
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-zinc-800/50 border-zinc-700 focus-visible:ring-primary/20 font-mono"
              required
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-zinc-800/50 border-zinc-700 focus-visible:ring-primary/20 font-mono"
              required
            />
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-black font-mono font-medium"
            >
              <Mail className="w-4 h-4 mr-2" />
              {mode === "signin" ? "Sign In" : "Sign Up"}
            </Button>
          </form>

          <div className="text-center text-sm font-mono">
            <span className="text-foreground/60">
              {mode === "signin"
                ? "Don't have an account? "
                : "Already have an account? "}
            </span>
            <button
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="text-primary hover:text-primary/80 transition-colors"
            >
              {mode === "signin" ? "Sign Up" : "Sign In"}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
