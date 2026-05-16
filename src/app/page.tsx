"use client";

import { useHackerEngine } from "../hooks/useHackerEngine";
import TerminalConsole from "../components/TerminalConsole";
import NodeMap from "../components/NodeMap";
import SystemSpecs from "../components/SystemSpecs";

export default function CyberpunkHackerGame() {
  const { logs, nodes, tracePercent, credits, isGameOver, executeCommand, resetGame } = useHackerEngine();

  return (
    <main className="min-h-screen bg-zinc-950 text-green-400 p-4 md:p-8 flex flex-col justify-center items-center select-none relative">
      {/* Scanline CRT overlay filter */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[length:100%_4px] pointer-events-none z-50" />
      
      <div className="w-full max-w-4xl space-y-4">
        
        {/* GAME HEADER METADATA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-green-500/20 pb-3 gap-2">
          <div>
            <h1 className="text-xl font-black tracking-widest text-white uppercase flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              NETRUNNER://MAINFRAME_BREACH
            </h1>
            <p className="text-[10px] text-green-500/50 font-mono mt-0.5">
              Secure Corporate Encryption Hack Engine v4.0.9 // Localhost:8080
            </p>
          </div>
          <button 
            onClick={resetGame}
            className="bg-red-950/30 hover:bg-red-950/60 text-red-400 border border-red-500/30 px-3 py-1 rounded font-mono text-xs font-bold uppercase tracking-wider transition-all"
          >
            Hard Wipe Memory (Reset)
          </button>
        </div>

        {/* CONDITION OVERLAYS: GAME OVER OR WIN CONSTRAINTS */}
        {isGameOver ? (
          <div className="bg-red-950/40 border-2 border-red-500 p-8 rounded-xl text-center font-mono space-y-4 animate-pulse shadow-[0_0_40px_rgba(239,68,68,0.2)]">
            <h2 className="text-2xl font-black tracking-widest text-red-500 uppercase">🚨 TERMINAL LOCKED DOWN 🚨</h2>
            <p className="text-sm text-gray-400 max-w-md mx-auto">
              Your digital footprint was tracked by corporate AI Sentinels. Neural link terminated. Security forces dispatched to your location coordinates.
            </p>
            <button 
              onClick={resetGame}
              className="bg-red-600 hover:bg-red-700 text-white font-black px-6 py-2 rounded shadow-xl tracking-widest text-xs uppercase transition-transform transform hover:scale-105"
            >
              Boot New Proxy Shell
            </button>
          </div>
        ) : (
          <>
            {/* SPECS STRIP MATRIX */}
            <SystemSpecs tracePercent={tracePercent} credits={credits} />

            {/* NODES VISUALIZATION PLATFORM */}
            <NodeMap nodes={nodes} onNodeClick={executeCommand} />

            {/* LIVE COMMAND TERMINAL CONSOLE INTERFACE */}
            <TerminalConsole logs={logs} onCommand={executeCommand} />
          </>
        )}

      </div>
    </main>
  );
}