import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Play, Trash2, Filter, Activity, Server, Shield, Sparkles } from 'lucide-react';
import { LogEntry, BotTelemetry } from '../types';

interface TerminalConsoleProps {
  logs: LogEntry[];
  onExecuteCommand: (cmdString: string) => Promise<any>;
  onClearLogs: () => void;
  telemetry: BotTelemetry | null;
}

export const TerminalConsole: React.FC<TerminalConsoleProps> = ({
  logs,
  onExecuteCommand,
  onClearLogs,
  telemetry,
}) => {
  const [cmdInput, setCmdInput] = useState('');
  const [filterLevel, setFilterLevel] = useState<string>('ALL');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmdInput.trim()) return;

    const command = cmdInput.trim();
    setCmdInput('');
    await onExecuteCommand(command.startsWith('/') ? command : `/${command}`);
  };

  const filteredLogs = logs.filter((log) => {
    if (filterLevel === 'ALL') return true;
    return log.level === filterLevel;
  });

  const getLevelBadge = (level: LogEntry['level']) => {
    switch (level) {
      case 'INFO':
        return <span className="text-blue-400 font-bold">[INFO]</span>;
      case 'WARN':
        return <span className="text-amber-400 font-bold">[WARN]</span>;
      case 'EXEC':
        return <span className="text-emerald-400 font-bold">[EXEC]</span>;
      case 'AURA':
        return <span className="text-purple-400 font-bold">[AURA]</span>;
      case 'ERROR':
        return <span className="text-red-400 font-bold">[ERR!]</span>;
      default:
        return <span className="text-zinc-400 font-bold">[{level}]</span>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 pb-12 font-mono text-xs">
      {/* Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center gap-3">
          <Activity className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <div className="text-[10px] text-zinc-500 uppercase">Process Status</div>
            <div className="font-bold text-zinc-200 text-sm">ONLINE (200 OK)</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center gap-3">
          <Server className="w-5 h-5 text-purple-400 shrink-0" />
          <div>
            <div className="text-[10px] text-zinc-500 uppercase">Bot Uptime</div>
            <div className="font-bold text-zinc-200 text-sm">{telemetry?.uptimeFormatted || '3m 42s'}</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center gap-3">
          <Shield className="w-5 h-5 text-cyan-400 shrink-0" />
          <div>
            <div className="text-[10px] text-zinc-500 uppercase">Kyoka Suigetsu Sync</div>
            <div className="font-bold text-zinc-200 text-sm">100.0%</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <div className="text-[10px] text-zinc-500 uppercase">Total Executions</div>
            <div className="font-bold text-zinc-200 text-sm">{telemetry?.commandsProcessed ?? 34}</div>
          </div>
        </div>
      </div>

      {/* Terminal Main Window */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <TerminalIcon className="w-4 h-4 text-purple-400" />
            <span className="text-zinc-300 font-bold tracking-wider">AIZEN_CONSOLE_V2.5 [HUECO_MUNDO_NODE]</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter buttons */}
            <div className="flex items-center bg-zinc-950 p-0.5 rounded-lg border border-zinc-800 text-[10px]">
              {['ALL', 'INFO', 'EXEC', 'AURA', 'WARN'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setFilterLevel(lvl)}
                  className={`px-2 py-0.5 rounded transition-colors ${
                    filterLevel === lvl
                      ? 'bg-purple-950 text-purple-300 border border-purple-800/60 font-bold'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <button
              onClick={onClearLogs}
              className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 transition-colors"
              title="Clear terminal logs"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Terminal Screen / Logs Feed */}
        <div className="h-96 overflow-y-auto p-4 space-y-2 bg-black/80 font-mono text-[11px] leading-relaxed select-text">
          <div className="text-purple-400/80 pb-2 border-b border-zinc-900">
            [AIZEN OS] Mastermind Command Terminal Initialized. All subsystems synchronized.
            <br />
            {"Type `/help`, `/status`, `/strategy <goal>`, `/quote`, `/shikai`, or `/hollowfy` to execute."}
          </div>

          {filteredLogs.map((log) => (
            <div key={log.id} className="flex items-start gap-2 hover:bg-zinc-900/40 px-1 py-0.5 rounded">
              <span className="text-zinc-600 shrink-0 select-none">{log.timestamp}</span>
              <span className="shrink-0">{getLevelBadge(log.level)}</span>
              <span className="text-zinc-300 whitespace-pre-wrap break-all flex-1">{log.message}</span>
            </div>
          ))}

          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Input Line */}
        <form onSubmit={handleSubmit} className="p-3 bg-zinc-950 border-t border-zinc-800 flex items-center gap-2">
          <span className="text-purple-400 font-bold shrink-0 select-none flex items-center gap-1">
            <span>aizen@mastermind:~$</span>
          </span>

          <input
            id="terminal-cmd-input"
            type="text"
            value={cmdInput}
            onChange={(e) => setCmdInput(e.target.value)}
            placeholder="enter command (e.g. /status, /strategy conquer-tech, /shikai)..."
            className="flex-1 bg-transparent border-none text-zinc-100 placeholder-zinc-600 text-xs focus:outline-none font-mono"
            autoComplete="off"
            spellCheck="false"
          />

          <button
            type="submit"
            disabled={!cmdInput.trim()}
            className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-30 disabled:cursor-not-allowed text-white flex items-center gap-1 text-xs font-semibold transition-colors"
          >
            <Play className="w-3 h-3" />
            <span>Run</span>
          </button>
        </form>
      </div>

      {/* Quick Command Bar */}
      <div className="flex items-center gap-2 flex-wrap text-zinc-400">
        <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Quick Run:</span>
        {['/status', '/strategy build-ai-empire', '/shikai', '/hollowfy', '/quote', '/help'].map((cmd) => (
          <button
            key={cmd}
            onClick={() => onExecuteCommand(cmd)}
            className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-purple-950/60 hover:text-purple-300 hover:border-purple-500/40 border border-zinc-800 text-zinc-300 transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
};
