"use client";

import { SecurityNode } from "../hooks/useHackerEngine";

interface MapProps {
  nodes: SecurityNode[];
  onNodeClick: (cmd: string) => void;
}

export default function NodeMap({ nodes, onNodeClick }: MapProps) {
  return (
    <div className="bg-zinc-950 border border-green-500/20 p-4 rounded-xl relative overflow-hidden h-[260px] flex flex-col justify-between shadow-2xl">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[length:20px_20px] pointer-events-none" />
      
      <div className="relative z-10 text-[10px] font-mono text-green-500/60 tracking-widest uppercase border-b border-green-500/10 pb-1.5 flex justify-between">
        <span>🛰️ Subnet Server Hard-Nodes Matrix</span>
        <span className="animate-pulse text-cyan-400">Status: Intercepting</span>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-4 my-auto">
        {nodes.map((node) => (
          <div 
            key={node.id}
            onClick={() => onNodeClick(`bypass ${node.id}`)}
            className={`border p-3 rounded-lg text-center font-mono cursor-pointer transition-all duration-300 group select-none ${
              node.status === "BREACHED" 
                ? "bg-cyan-950/20 border-cyan-500 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                : node.status === "BYPASSING"
                ? "bg-amber-950/40 border-amber-500 text-amber-400 animate-pulse"
                : "bg-black/60 border-green-500/20 text-green-400/80 hover:border-green-400 hover:scale-105"
            }`}
          >
            <div className="text-[9px] text-gray-500 group-hover:text-green-300 transition-colors">{node.id}</div>
            <div className="text-xs font-black tracking-wide truncate mt-0.5">{node.name}</div>
            
            <div className="mt-3 flex items-center justify-center text-[10px] uppercase font-bold">
              {node.status === "BREACHED" && <span className="text-cyan-400 animate-pulse">✓ COMPROMISED</span>}
              {node.status === "BYPASSING" && <span className="text-amber-400">⚡ OVERFLOWING...</span>}
              {node.status === "LOCKED" && <span className="text-gray-500">🔒 SECURE ({node.difficulty}%)</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 text-[9px] font-mono text-gray-500 text-right italic">
        💡 Pro-Tip: Click any mainframe node card to run quick terminal bypass sequences.
      </div>
    </div>
  );
}