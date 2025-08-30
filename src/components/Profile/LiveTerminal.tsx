"use client";

import { useState, useEffect, useRef } from "react";

interface LiveTerminalProps {
  username: string;
}

export function LiveTerminal({ username }: LiveTerminalProps) {
  const [output, setOutput] = useState<string[]>([]);
  const [currentCommand, setCurrentCommand] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bootedRef = useRef(false);

  // Mock terminal commands and responses
  const commands = {
    help: [
      "Available commands:",
      "  status    - Show system status",
      "  whoami    - Display current user",
      "  events    - List registered events", 
      "  teams     - Show team information",
      "  hackquest - HackQuest details",
      "  clear     - Clear terminal",
      "  matrix    - Enter the matrix...",
      "  pantheon  - Show festival info",
    ],
    status: [
      "System Status: ONLINE",
      "Connection: SECURED",
      "Firewall: ACTIVE", 
      "Encryption: AES-256",
      "Server: PANTHEON_2025_MAIN",
      "Uptime: 48 days, 13 hours, 27 minutes",
    ],
    whoami: [
      `User: ${username}`,
      "Access Level: PARTICIPANT",
      "Session: AUTHENTICATED",
      "IP: 192.168.1.42",
      "Location: BIT Mesra Campus",
    ],
    events: [
      "Registered Events:",
      "  [01] HackQuest 2025 - ACTIVE",
      "  [02] Code Golf Championship - UPCOMING", 
      "  [03] AI/ML Workshop - COMPLETED",
      "  [04] Cybersecurity CTF - PENDING",
      "  [05] Web Dev Bootcamp - REGISTERED",
    ],
    teams: [
      "Team Memberships:",
      "  Code Crusaders (Leader) - HackQuest 2025",
      "  Neural Networks - AI Challenge", 
      "  Byte Bandits - Cybersecurity CTF",
      "Total Teams: 3",
    ],
    hackquest: [
      "HackQuest 2025 - The Ultimate Heist",
      "Status: ACTIVE",
      "Duration: 36 Hours",
      "Team: Code Crusaders",
      "Progress: Phase 2 - Implementation",
      "Next Checkpoint: 14:30 GMT",
    ],
    pantheon: [
      "PANTHEON 2025 - TRADITION TO TECHNOLOGY",
      "Date: September 5-7, 2025",
      "Venue: BIT Mesra, Ranchi", 
      "Theme: Future of Tech",
      "Participants: 5000+",
      "Events: 50+",
      "Prize Pool: ₹5,00,000+",
    ],
    matrix: [
      "Entering the matrix...",
      "01001000 01100001 01100011 01101011",
      "Decoding... HACK", 
      "01010001 01110101 01100101 01110011 01110100",
      "Decoding... QUEST",
      "Welcome to the digital realm, Neo.",
    ],
  };

  // Initialize terminal
  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;

    const bootSequence = async () => {
      const bootMessages = [
        "Initializing PANTHEON Terminal v2.5...",
        "Loading system modules...",
        "Establishing secure connection...",
        `Welcome, ${username}!`,
        "Type 'help' for available commands.",
        "",
      ];

      for (let i = 0; i < bootMessages.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 300));
        setOutput(prev => [...prev, bootMessages[i]]);
      }
      setIsConnected(true);
    };

    bootSequence();
  }, [username]);


  // Cursor blinking effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [output]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    // Just add the command itself, no extra "" here
    setOutput(prev => [...prev, `${username}@pantheon:~$ ${cmd}`]);

    if (trimmedCmd === "clear") {
        setOutput([]);
        return;
    }

    if (trimmedCmd in commands) {
        const response = commands[trimmedCmd as keyof typeof commands];
        response.forEach((line, index) => {
        setTimeout(() => {
            setOutput(prev => [...prev, line]);
        }, index * 100);
        });

        // Add one final spacer after response finishes
        setTimeout(() => {
        setOutput(prev => [...prev, ""]);
        }, response.length * 100 + 200);
    } else if (trimmedCmd !== "") {
        setOutput(prev => [
        ...prev,
        `Command not found: ${cmd}`,
        "Type 'help' for available commands.",
        ""
        ]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && currentCommand.trim()) {
      handleCommand(currentCommand);
      setCurrentCommand("");
    }
  };

  return (
    <div className="bg-black/90 backdrop-blur-sm border border-green-500/30 rounded-2xl p-0 shadow-[0_0_50px_rgba(34,197,94,0.15)] h-[400px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-green-500/30 bg-gradient-to-r from-green-900/20 to-emerald-900/20">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <span className="font-mono text-green-400 font-semibold">PANTHEON_TERMINAL</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-xs font-mono text-green-400">
              {isConnected ? 'LIVE' : 'CONNECTING...'}
            </span>
          </div>
          <div className="text-xs font-mono text-green-400/70">
            {username}@pantheon
          </div>
        </div>
      </div>

      {/* Content */}
      <div 
        ref={terminalRef}
        className="flex-1 p-4 overflow-y-auto font-mono text-sm text-green-400 bg-black/50"
        style={{ fontFamily: 'Fira Code, JetBrains Mono, monospace' }}
      >
        {output.map((line, index) => (
          <div key={index} className="leading-relaxed">
            {line.includes('@pantheon:~$') ? (
              <span className="text-yellow-400">{line}</span>
            ) : (
              <span className="text-green-400">{line}</span>
            )}
          </div>
        ))}
        
        {isConnected && (
          <div className="flex items-center">
            <span className="text-yellow-400 mr-2">{username}@pantheon:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={currentCommand}
              onChange={(e) => setCurrentCommand(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-transparent outline-none text-green-400 caret-green-400"
              autoFocus
              style={{ fontFamily: 'inherit' }}
            />
            <span className={`text-green-400 ml-1 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}>
              █
            </span>
          </div>
        )}
      </div>
    </div>
  );
}