import React from 'react';
import {
  Crown,
  BookOpen,
  Cpu,
  Code2,
  Sliders,
  Sparkles,
  Flame,
  Shield,
  RefreshCw,
  Key,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { PersonaConfig, BotTelemetry } from '../types';
import { PERSONAS } from '../data/aizenData';

interface BotControlPanelProps {
  activePersona: PersonaConfig;
  onSelectPersona: (p: PersonaConfig) => void;
  systemPrompt: string;
  setSystemPrompt: (prompt: string) => void;
  spiritualPressure: number;
  setSpiritualPressure: (val: number) => void;
  telemetry: BotTelemetry | null;
  onResetDefaults: () => void;
}

export const BotControlPanel: React.FC<BotControlPanelProps> = ({
  activePersona,
  onSelectPersona,
  systemPrompt,
  setSystemPrompt,
  spiritualPressure,
  setSpiritualPressure,
  telemetry,
  onResetDefaults,
}) => {
  const getPersonaIcon = (name: string) => {
    switch (name) {
      case 'mastermind':
        return <Crown className="w-5 h-5" />;
      case 'captain':
        return <BookOpen className="w-5 h-5" />;
      case 'tactician':
        return <Cpu className="w-5 h-5" />;
      case 'architect':
        return <Code2 className="w-5 h-5" />;
      default:
        return <Crown className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Title */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h2 className="font-cinzel text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-purple-400" />
            AIZEN Bot Mastermind Control Center
          </h2>
          <p className="text-xs text-zinc-400 font-mono mt-1">
            Configure persona mindsets, spiritual pressure, heuristic parameters, and system prompts.
          </p>
        </div>

        <button
          onClick={onResetDefaults}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Persona Selection Matrix */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-purple-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          Active Persona Mindset
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.values(PERSONAS).map((persona) => {
            const isSelected = activePersona.id === persona.id;
            return (
              <div
                key={persona.id}
                onClick={() => onSelectPersona(persona)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-purple-950/40 border-purple-500/60 shadow-lg shadow-purple-950/50 ring-1 ring-purple-500/40'
                    : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        isSelected
                          ? 'bg-purple-900/60 border-purple-500/50 text-purple-300'
                          : 'bg-zinc-800/80 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      {getPersonaIcon(persona.id)}
                    </div>
                    <div>
                      <h4 className="font-cinzel font-bold text-sm text-zinc-100">{persona.name}</h4>
                      <p className="text-[11px] text-purple-400 font-mono">{persona.subtitle}</p>
                    </div>
                  </div>

                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  )}
                </div>

                <p className="text-xs text-zinc-400 mt-3 leading-relaxed">
                  {persona.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Spiritual Pressure / Temperature Slider */}
      <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-purple-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-purple-400" />
            Spiritual Pressure (Reiatsu Density / Model Temperature)
          </label>
          <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-purple-950 border border-purple-800/60 text-purple-300 font-bold">
            {spiritualPressure}%
          </span>
        </div>

        <input
          id="pressure-slider"
          type="range"
          min="10"
          max="100"
          value={spiritualPressure}
          onChange={(e) => setSpiritualPressure(Number(e.target.value))}
          className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
        />

        <div className="flex justify-between text-[10px] font-mono text-zinc-500">
          <span>Subtle & Precise (10%)</span>
          <span>Tactical Balance (50%)</span>
          <span>Absolute Dominion / Kyōka Suigetsu (100%)</span>
        </div>
      </div>

      {/* Custom System Prompt Editor */}
      <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
        <label className="text-xs font-semibold text-purple-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-purple-400" />
          Mastermind System Directives & Context Overrides
        </label>
        <p className="text-xs text-zinc-400">
          Inject specific rules, domain knowledge, or roleplay constraints into Aizen Bot’s memory buffer.
        </p>

        <textarea
          id="system-prompt-textarea"
          rows={4}
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          placeholder="e.g. Always structure explanations with a strategic 3-step breakdown and analyze code complexity with big-O notation."
          className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500/60 rounded-xl p-3 text-xs text-zinc-200 font-mono focus:outline-none leading-relaxed"
        />
      </div>

      {/* Telemetry and Intelligence Engine Status */}
      <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-purple-400" />
          <h3 className="font-cinzel text-sm font-bold text-zinc-100">Engine & Intelligence Core</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80">
            <span className="text-[10px] text-zinc-500 uppercase">Active Engine</span>
            <div className="text-purple-300 font-semibold mt-0.5">
              {telemetry?.model || 'aizen-heuristic-core'}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80">
            <span className="text-[10px] text-zinc-500 uppercase">Commands Handled</span>
            <div className="text-purple-300 font-semibold mt-0.5">
              {telemetry?.commandsProcessed ?? 0}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80">
            <span className="text-[10px] text-zinc-500 uppercase">Memory Footprint</span>
            <div className="text-purple-300 font-semibold mt-0.5">
              {telemetry?.memoryUsageMB ? `${telemetry.memoryUsageMB} MB` : '18.4 MB'}
            </div>
          </div>
        </div>

        <div className="text-[11px] text-zinc-400 bg-zinc-950/80 p-3 rounded-xl border border-zinc-800/80 flex items-start gap-2">
          <Key className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <span>
            To connect live generative Gemini intelligence, define <code className="text-purple-300 bg-purple-950/80 px-1 py-0.5 rounded">GEMINI_API_KEY</code> in your environment settings. AIZEN BOT seamlessly falls back to the embedded master heuristic core when running offline.
          </span>
        </div>
      </div>
    </div>
  );
};
