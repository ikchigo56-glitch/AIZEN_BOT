import React from 'react';
import { Send, Volume2, VolumeX, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { aizenMukenAvatar } from '../assets/images';

interface HeaderProps {
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean | ((prev: boolean) => boolean)) => void;
  onTriggerKyokaSuigetsu: () => void;
  telegramHandle: string;
}

export const Header: React.FC<HeaderProps> = ({
  soundEnabled,
  setSoundEnabled,
  onTriggerKyokaSuigetsu,
  telegramHandle,
}) => {
  const telegramUrl = `https://t.me/${telegramHandle.replace('@', '')}`;

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md px-4 lg:px-8 py-3.5">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Brand & Bot identity */}
        <div className="flex items-center gap-3.5">
          <button
            id="header-brand-btn"
            onClick={onTriggerKyokaSuigetsu}
            title="Aura Kyōka Suigetsu"
            className="group relative flex items-center justify-center w-11 h-11 rounded-2xl overflow-hidden border border-purple-500/50 hover:border-purple-400 hover:scale-105 transition-all shadow-lg shadow-purple-950/60"
          >
            <img
              src={aizenMukenAvatar}
              alt="Aizen Bot Muken"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-cinzel text-base md:text-lg font-black tracking-wider text-zinc-100 flex items-center gap-2">
                AIZEN <span className="text-purple-400 font-mono text-xs tracking-normal px-1.5 py-0.5 rounded bg-purple-950/90 border border-purple-700/50">BOT</span>
              </h1>
              <div className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800/50 text-[11px] text-emerald-300 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>En Ligne 24/7</span>
              </div>
            </div>
            <p className="text-xs text-purple-300/80 font-mono flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>{telegramHandle}</span>
            </p>
          </div>
        </div>

        {/* Right utility actions: Direct Telegram Button & Sound */}
        <div className="flex items-center gap-2.5">
          {/* Sound toggle */}
          <button
            id="sound-toggle-btn"
            onClick={() => setSoundEnabled((prev) => !prev)}
            className={`p-2.5 rounded-xl border transition-colors ${
              soundEnabled
                ? 'bg-purple-950/40 border-purple-500/40 text-purple-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300'
            }`}
            title={soundEnabled ? 'Désactiver le son' : 'Activer les effets sonores'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <a
            id="header-open-telegram-btn"
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-sky-950/50 hover:scale-105 transition-all"
          >
            <Send className="w-4 h-4 fill-current" />
            <span className="hidden sm:inline">Lancer sur</span>
            <span>Telegram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>
    </header>
  );
};

