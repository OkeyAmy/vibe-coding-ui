"use client";

import { ChevronDown, ChevronUp, Zap } from 'lucide-react';

interface FileEdit {
  id: string;
  name: string;
  type: "create" | "edit" | "delete";
  changes: number;
  isExpanded: boolean;
}

interface FileEditsPanelProps {
  fileEdits: FileEdit[];
  onToggleExpand: (id: string) => void;
}

export function FileEditsPanel({ fileEdits, onToggleExpand }: FileEditsPanelProps) {
  if (fileEdits.length === 0) return null;

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between bg-zinc-800/30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono text-foreground/80">
            {fileEdits.length} Files Generated
          </span>
        </div>
        <span className="text-xs font-mono text-primary">Review</span>
      </div>
      <div className="divide-y divide-zinc-800">
        {fileEdits.map((file) => (
          <div key={file.id} className="p-3 hover:bg-zinc-800/50 transition-colors cursor-pointer">
            <div
              onClick={() => onToggleExpand(file.id)}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2 flex-1">
                <span className="text-xs text-primary/60">
                  {file.type === "create" ? "+" : "~"}
                </span>
                <span className="text-sm font-mono text-foreground/90">
                  {file.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-foreground/40 font-mono">
                  +{file.changes}
                </span>
                {file.isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-foreground/40" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-foreground/40" />
                )}
              </div>
            </div>
            {file.isExpanded && (
              <div className="mt-2 pt-2 border-t border-zinc-800/50 text-xs text-foreground/60 font-mono">
                <div className="bg-zinc-950/50 p-2 rounded max-h-20 overflow-auto">
                  // {file.changes} lines of code generated...
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
