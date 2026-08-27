import React, { useState } from 'react';
import { BotCommand } from '../types';
import { BOT_COMMANDS } from '../data/aizenData';
import { Terminal, Search, X, CornerDownLeft, Sparkles, ChevronRight } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onExecuteCommand: (cmdString: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onExecuteCommand,
}) => {
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const filteredCommands = BOT_COMMANDS.filter(
    (c) =>
      c.command.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (cmd: BotCommand) => {
    onExecuteCommand(cmd.example || cmd.command);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl bg-zinc-900 border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-950/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-zinc-800 bg-zinc-950/60">
          <Terminal className="w-5 h-5 text-purple-400 mr-3 shrink-0" />
          <input
            id="command-palette-input"
            type="text"
            placeholder="Type a slash command or search capabilities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent border-none text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none font-mono"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command list */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-zinc-800/40 font-mono text-xs">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-zinc-500">
              No matching command found. Type any custom message to converse directly with Aizen.
            </div>
          ) : (
            filteredCommands.map((cmd) => (
              <div
                key={cmd.command}
                onClick={() => handleSelect(cmd)}
                className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-purple-950/40 hover:border-purple-500/20 border border-transparent cursor-pointer transition-all"
              >
                <div className="flex items-start gap-3">
                  <span className="font-semibold text-purple-300 px-2 py-1 rounded bg-purple-950/60 border border-purple-800/50">
                    {cmd.syntax}
                  </span>
                  <div>
                    <p className="text-zinc-300 font-sans text-xs">{cmd.description}</p>
                    <span className="text-[10px] text-zinc-500 font-mono">Example: {cmd.example}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 text-purple-400 transition-opacity">
                  <span className="text-[10px]">Execute</span>
                  <CornerDownLeft className="w-3.5 h-3.5" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-zinc-800/80 bg-zinc-950 text-[11px] text-zinc-400 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-purple-400" />
            <span>AIZEN Mastermind Command Protocol</span>
          </div>
          <span className="text-zinc-500">Esc to close</span>
        </div>
      </div>
    </div>
  );
};
