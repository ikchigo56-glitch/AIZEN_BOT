import React, { useState } from 'react';
import { Header } from './components/Header';
import { TelegramShowcase } from './components/TelegramShowcase';
import { playTacticalBlip } from './utils/audioUtils';

export function App() {
  const [telegramHandle] = useState<string>('@Hydro_silverbot');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [kyokaSuigetsuActive, setKyokaSuigetsuActive] = useState<boolean>(false);

  // Trigger Kyōka Suigetsu Illusion Flash
  const triggerKyokaSuigetsu = () => {
    if (soundEnabled) playTacticalBlip('shikai');
    setKyokaSuigetsuActive(true);
    setTimeout(() => {
      setKyokaSuigetsuActive(false);
    }, 1800);
  };

  return (
    <div className={`min-h-screen bg-zinc-950 text-zinc-100 flex flex-col relative ${kyokaSuigetsuActive ? 'aura-pulse' : ''}`}>
      {/* Kyōka Suigetsu Fullscreen Hypnosis Flash Overlay */}
      {kyokaSuigetsuActive && (
        <div className="fixed inset-0 z-50 pointer-events-none bg-gradient-to-tr from-purple-900/30 via-cyan-900/20 to-purple-600/30 backdrop-blur-[2px] animate-pulse flex items-center justify-center">
          <div className="font-cinzel text-2xl md:text-4xl text-purple-200 font-bold tracking-widest px-8 py-4 rounded-2xl bg-black/80 border border-purple-500/60 shadow-2xl">
            砕けろ、鏡花水月
          </div>
        </div>
      )}

      {/* Header */}
      <Header
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onTriggerKyokaSuigetsu={triggerKyokaSuigetsu}
        telegramHandle={telegramHandle}
      />

      {/* Main Vitrine Showcase */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
        <TelegramShowcase
          telegramHandle={telegramHandle}
          soundEnabled={soundEnabled}
        />
      </main>

      {/* Simple Vitrine Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950/80 py-8 px-4 text-center text-xs text-zinc-500 font-mono space-y-2">
        <div className="flex items-center justify-center gap-2">
          <span>AIZEN BOT</span>
          <span>•</span>
          <a
            href={`https://t.me/${telegramHandle.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:underline font-semibold"
          >
            {telegramHandle}
          </a>
        </div>
        <p className="text-[11px] text-zinc-600">
          Vitrine officielle • Inspiré par Sosuke Aizen • Dédié à la communauté Bleach & Telegram
        </p>
      </footer>
    </div>
  );
}

export default App;
