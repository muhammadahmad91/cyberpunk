"use client";

import { useState, useEffect } from "react";

export interface LogEntry {
  text: string;
  type: "system" | "success" | "error" | "warning";
  timestamp: string;
}

export interface SecurityNode {
  id: string;
  name: string;
  status: "LOCKED" | "BYPASSING" | "BREACHED";
  difficulty: number;
  reward: number;
}

export function useHackerEngine() {
  const [logs, setLogs] = useState<LogEntry[]>([
    { text: "CORP_NET MAINBOARD INITIALIZED...", type: "system", timestamp: "00:00:01" },
    { text: "WARNING: UNAUTHORIZED ACCESS DETECTED IN SUBNET-4", type: "warning", timestamp: "00:00:02" },
    { text: "Type 'help' to fetch active matrix protocols.", type: "system", timestamp: "00:00:03" }
  ]);
  
  const [nodes, setNodes] = useState<SecurityNode[]>([
    { id: "NODE-01", name: "Gateway Proxy", status: "LOCKED", difficulty: 20, reward: 100 },
    { id: "NODE-02", name: "Financial Database", status: "LOCKED", difficulty: 45, reward: 400 },
    { id: "NODE-03", name: "AI Core Kernel", status: "LOCKED", difficulty: 80, reward: 1000 },
  ]);

  const [tracePercent, setTracePercent] = useState(0);
  const [credits, setCredits] = useState(150);
  const [isGameOver, setIsGameOver] = useState(false);

  // Background Trace Mechanism
  useEffect(() => {
    if (isGameOver) return;
    
    const hasActiveBreach = nodes.some(n => n.status === "BYPASSING");
    if (!hasActiveBreach) return;

    const interval = setInterval(() => {
      setTracePercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGameOver(true);
          return 100;
        }
        return prev + 2;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [nodes, isGameOver]);

  const addLog = (text: string, type: LogEntry["type"] = "system") => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, { text, type, timestamp: time }]);
  };

  const executeCommand = (cmdStr: string) => {
    if (isGameOver) return;
    const parts = cmdStr.trim().toLowerCase().split(" ");
    const baseCmd = parts[0];

    switch (baseCmd) {
      case "help":
        addLog("Available Vectors: 'scan' | 'bypass [id]' | 'clear' | 'inject-root'", "system");
        break;
        
      case "scan":
        addLog("Scanning global subnets... 3 target nodes identified.", "system");
        setNodes(prev => prev.map(n => n.status === "LOCKED" ? { ...n, difficulty: Math.max(10, n.difficulty - 5) } : n));
        break;

      case "clear":
        setLogs([]);
        break;

      case "bypass":
        const targetId = parts[1]?.toUpperCase();
        const foundNode = nodes.find(n => n.id === targetId);
        
        if (!foundNode) {
          addLog(`Error: Target vector [${parts[1] || "NULL"}] not found.`, "error");
        } else if (foundNode.status === "BREACHED") {
          addLog(`Node ${targetId} is already fully compromised.`, "warning");
        } else {
          addLog(`Initiating overflow handshake on ${targetId}... Trace protocol triggered!`, "warning");
          setNodes(prev => prev.map(n => n.id === targetId ? { ...n, status: "BYPASSING" } : n));
          
          // Simulate puzzle processing sequence
          setTimeout(() => {
            setNodes(prev => prev.map(n => {
              if (n.id === targetId && n.status === "BYPASSING") {
                addLog(`SUCCESS: ${n.name} framework breached! +${n.reward}CR gathered.`, "success");
                setCredits(c => c + n.reward);
                return { ...n, status: "BREACHED" };
              }
              return n;
            }));
          }, 4000);
        }
        break;

      case "inject-root":
        if (credits < 200) {
          addLog("Insufficient Credits (200CR Required) for root kit exploit.", "error");
        } else {
          setCredits(c => c - 200);
          setTracePercent(prev => Math.max(0, prev - 30));
          addLog("Rootkit active: Decoupled tracing sequences by 30%.", "success");
        }
        break;

      default:
        addLog(`Unknown terminal command sequence: '${baseCmd}'`, "error");
    }
  };

  const resetGame = () => {
    setTracePercent(0);
    setCredits(150);
    setIsGameOver(false);
    setNodes([
      { id: "NODE-01", name: "Gateway Proxy", status: "LOCKED", difficulty: 20, reward: 100 },
      { id: "NODE-02", name: "Financial Database", status: "LOCKED", difficulty: 45, reward: 400 },
      { id: "NODE-03", name: "AI Core Kernel", status: "LOCKED", difficulty: 80, reward: 1000 },
    ]);
    setLogs([{ text: "SYSTEM OVERRIDE RESET COMPLETE.", type: "success", timestamp: "00:00:00" }]);
  };

  return { logs, nodes, tracePercent, credits, isGameOver, executeCommand, resetGame };
}