"use client";

import { ChevronDown, ChevronUp } from 'lucide-react';

interface AIAction {
  id: string;
  title: string;
  status: "pending" | "in-progress" | "done";
  details: string;
  isExpanded: boolean;
}

interface AIActionsPanelProps {
  actions: AIAction[];
  onToggleExpand: (id: string) => void;
}

export function AIActionsPanel({ actions, onToggleExpand }: AIActionsPanelProps) {
  if (actions.length === 0) return null;

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center gap-2 bg-zinc-800/30">
        <span className="text-sm font-mono text-foreground/80">AI Actions</span>
      </div>
      <div className="divide-y divide-zinc-800">
        {actions.map((action) => (
          <div key={action.id} className="p-3 hover:bg-zinc-800/50 transition-colors">
            <div
              onClick={() => onToggleExpand(action.id)}
              className="flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2 flex-1">
                <span
                  className={`w-2 h-2 rounded-full ${
                    action.status === "done"
                      ? "bg-green-500"
                      : action.status === "in-progress"
                      ? "bg-primary animate-pulse"
                      : "bg-foreground/20"
                  }`}
                />
                <span className="text-sm text-foreground/90">{action.title}</span>
              </div>
              {action.isExpanded ? (
                <ChevronUp className="w-4 h-4 text-foreground/40" />
              ) : (
                <ChevronDown className="w-4 h-4 text-foreground/40" />
              )}
            </div>
            {action.isExpanded && (
              <div className="mt-2 pt-2 border-t border-zinc-800/50 text-xs text-foreground/60 font-mono">
                {action.details}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
