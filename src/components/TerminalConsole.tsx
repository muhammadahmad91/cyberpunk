"use client";

import React, { useState, useRef, useEffect } from "react";
import { LogEntry } from "../hooks/useHackerEngine";

interface TerminalProps {
  logs: LogEntry[];
  onCommand: (cmd: string) => void;
}

export default function TerminalConsole({ logs, onCommand }: TerminalProps) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onCommand(input);
    setInput("");
  };

  return (
    <div className="bg-black/80 border border-green-500/30 p-4 rounded-xl flex flex-col h-[320px] font-mono shadow-[0_0_30px_rgba(34,197,94,0.05)] shadow-inner">
      <div className="flex-1 overflow-y-auto space-y-1 text-xs pr-2 scrollbar-thin scrollbar-thumb-green-900">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-green-500/40">[{log.timestamp}]</span>
            <span className={
              log.type === "error" ? "text-red-400 font-bold" :
              log.type === "warning" ? "text-amber-400 animate-pulse" :
              log.type === "success" ? "text-cyan-400 font-bold" : "text-green-400"
            }>
              {log.type === "error" && "✖ "}
              {log.type === "success" && "✔ "}
              {log.text}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex items-center border-t border-green-500/20 pt-2 text-sm">
        <span className="text-green-400 font-bold mr-2 animate-pulse">root@mainframe:~#</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type command here (e.g. help, scan)..."
          className="bg-transparent flex-1 focus:outline-none text-green-300 placeholder-green-800 caret-green-400 font-mono"
          autoFocus
        />
      </form>
    </div>
  );
}