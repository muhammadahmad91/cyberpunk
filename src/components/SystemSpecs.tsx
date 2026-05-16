"use client";

interface SpecProps {
  tracePercent: number;
  credits: number;
}

export default function SystemSpecs({ tracePercent, credits }: SpecProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
      {/* TRACE INDEX MONITOR */}
      <div className="bg-black/40 border border-green-500/20 p-4 rounded-xl space-y-2 relative">
        <div className="flex justify-between items-center">
          <span className="text-green-500/50 font-bold uppercase">Mainframe Security Trace Counter</span>
          <span className={`font-black ${tracePercent > 70 ? "text-red-500 animate-ping absolute right-4" : "text-white"}`}>
            {tracePercent}%
          </span>
          {tracePercent <= 70 && <span className="text-white font-bold">{tracePercent}%</span>}
        </div>
        <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-green-500/10 p-[1px]">
          <div 
            className={`h-full rounded-full transition-all duration-300 ${
              tracePercent > 75 ? "bg-red-500 shadow-[0_0_10px_#ef4444]" :
              tracePercent > 40 ? "bg-amber-400 shadow-[0_0_10px_#f59e0b]" : "bg-green-400"
            }`} 
            style={{ width: `${tracePercent}%` }}
          />
        </div>
      </div>

      {/* BITCOIN/CREDIT LEDGER */}
      <div className="bg-black/40 border border-green-500/20 p-4 rounded-xl flex items-center justify-between">
        <div>
          <p className="text-green-500/40 text-[9px] uppercase tracking-wider">Acquired Crypto Liquidity</p>
          <p className="text-2xl font-black text-cyan-400 mt-1 tracking-wider">
            {credits} <span className="text-xs font-normal text-gray-500">CR</span>
          </p>
        </div>
        <div className="text-right text-[10px] text-green-500/60 space-y-0.5">
          <p>Proxy Bypass: <span className="text-white">ONLINE</span></p>
          <p>Rootkit Tool cost: <span className="text-amber-400">200 CR</span></p>
        </div>
      </div>
    </div>
  );
}