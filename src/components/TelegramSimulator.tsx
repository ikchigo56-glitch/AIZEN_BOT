import React, { useState, useRef, useEffect } from 'react';
import { Send, CheckCheck, Sparkles, Volume2, Bot, CornerDownLeft, Play, ExternalLink, Zap } from 'lucide-react';
import { aizenLogo } from '../assets/images';
import { speakText, playTacticalBlip } from '../utils/audioUtils';

interface TelegramSimulatorProps {
  telegramHandle: string;
  soundEnabled: boolean;
}

interface SimulatedMsg {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  inlineButtons?: { label: string; action: string }[];
}

export const TelegramSimulator: React.FC<TelegramSimulatorProps> = ({ telegramHandle, soundEnabled }) => {
  const [messages, setMessages] = useState<SimulatedMsg[]>([
    {
      id: '1',
      sender: 'user',
      text: '/start',
      time: '12:00',
    },
    {
      id: '2',
      sender: 'bot',
      text: `👋 Bienvenue dans le sanctuaire d'**AIZEN BOT**.\n\nDepuis quand aviez-vous l'impression que vous n'étiez pas destiné à me rejoindre ? Je suis votre bot Telegram suprême pour la stratégie, les citations, la puissance et l'intelligence conversationnelle.\n\nChoisissez une commande ci-dessous ou écrivez-moi directement :`,
      time: '12:00',
      inlineButtons: [
        { label: '⚔️ Stratégie', action: '/strategy' },
        { label: '📜 Citation Culte', action: '/quote' },
        { label: '🔮 Kyōka Suigetsu', action: '/shikai' },
        { label: '⚡ État du Bot', action: '/status' },
      ],
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (userText: string) => {
    if (!userText.trim()) return;

    if (soundEnabled) playTacticalBlip('click');

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: SimulatedMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: userText,
      time: currentTime,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      let botReply = '';
      let inlineButtons: { label: string; action: string }[] | undefined = undefined;

      const lower = userText.toLowerCase().trim();

      if (lower.startsWith('/quote') || lower === 'citation') {
        const quotes = [
          "« L'admiration est l'état le plus éloigné de la compréhension. »",
          "« Personne ne se tient au sommet du monde. Ni toi, ni moi, pas même les dieux. Mais ce vide insupportable prend fin aujourd'hui. »",
          "« La peur est nécessaire à l'évolution. La peur de disparaître à tout instant. »",
          "« Depuis quand avais-tu l'impression que je n'utilisais pas Kyōka Suigetsu ? »",
          "« La raison n'existe que pour ceux qui ne peuvent vivre sans s'y raccrocher. »",
        ];
        botReply = quotes[Math.floor(Math.random() * quotes.length)];
        inlineButtons = [
          { label: '🔄 Autre citation', action: '/quote' },
          { label: '🚀 Ouvrir Telegram', action: 'open_tg' },
        ];
      } else if (lower.startsWith('/shikai') || lower.startsWith('/bankai') || lower === 'illusion') {
        botReply = "砕けろ、鏡花水月\n\n**[Shatter, Kyōka Suigetsu]**\nHypnose totale activée. Tous les cinq sens de vos interlocuteurs sont désormais sous notre contrôle parfait.";
        inlineButtons = [
          { label: '🌌 Déployer Hōgyoku', action: '/hollowfy' },
          { label: '⚡ Diagnostic', action: '/status' },
        ];
      } else if (lower.startsWith('/strategy') || lower.includes('strategie') || lower.includes('plan')) {
        botReply = "♟️ **Plan Stratégique en 3 Phases :**\n\n1. **Observation Silencieuse** : Analyser les failles de l'adversaire sans dévoiler vos intentions.\n2. **Contrôle de l'Environnement** : Manipuler les variables pour que chaque mouvement adverse serve votre objectif.\n3. **Exécution Implacable** : Frapper avec une précision chirurgicale absolue.";
        inlineButtons = [
          { label: '📜 Citation', action: '/quote' },
          { label: '📲 Tester en direct', action: 'open_tg' },
        ];
      } else if (lower.startsWith('/status') || lower === 'etat') {
        botReply = "⚡ **Aizen Bot - Métriques en Direct**\n\n• Pression Spirituelle : **100% (Optimale)**\n• Disponibilité Telegram : **24/7 En Ligne**\n• Temps de réponse moyen : **12ms**\n• Module Kyōka Suigetsu : **Synchronisé**";
      } else if (lower.startsWith('/help') || lower === 'aide') {
        botReply = "📖 **Commandes Disponibles sur Telegram :**\n\n• `/start` - Lancer le bot\n• `/quote` - Citation philosophique d'Aizen\n• `/strategy <sujet>` - Analyse tactique\n• `/shikai` - Invocation de Kyōka Suigetsu\n• `/hollowfy` - Transcendance Hōgyoku\n• `/status` - Diagnostic du serveur";
      } else {
        // Fetch from API
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: userText, persona: 'mastermind' }),
        });
        if (res.ok) {
          const data = await res.json();
          botReply = data.reply;
        } else {
          botReply = "Tout se déroule exactement selon mes prévisions. Posez votre question ou rejoignez-moi sur Telegram.";
        }
      }

      setTimeout(() => {
        setIsTyping(false);
        const botMsg: SimulatedMsg = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: botReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          inlineButtons,
        };
        setMessages((prev) => [...prev, botMsg]);
        if (soundEnabled) playTacticalBlip('receive');
      }, 700);
    } catch (e) {
      setIsTyping(false);
      const fallbackMsg: SimulatedMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: "Votre requête a été intégrée dans mes calculs. Rendez-vous sur Telegram pour la pleine puissance !",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    }
  };

  const handleButtonClick = (action: string) => {
    if (action === 'open_tg') {
      window.open(`https://t.me/${telegramHandle.replace('@', '')}`, '_blank');
      return;
    }
    handleSend(action);
  };

  return (
    <div className="w-full max-w-md mx-auto rounded-3xl bg-[#0f141c] border border-zinc-800/90 shadow-2xl overflow-hidden flex flex-col h-[560px] relative font-sans text-xs">
      {/* Telegram Chat Header */}
      <div className="bg-[#17212b] px-4 py-3 border-b border-[#232e3c] flex items-center justify-between text-zinc-100 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={aizenLogo}
              alt="Aizen Bot Avatar"
              className="w-10 h-10 rounded-full object-cover border border-purple-500/50 shadow"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#17212b] rounded-full" />
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-bold text-sm text-zinc-100">
              <span>Aizen Bot</span>
              <span className="px-1.5 py-0.2 rounded bg-purple-900/60 text-purple-300 text-[10px] font-mono border border-purple-700/50">
                BOT
              </span>
            </div>
            <div className="text-[11px] text-[#6c7883] flex items-center gap-1 font-mono">
              <span>{telegramHandle}</span>
              <span>•</span>
              <span className="text-emerald-400">en ligne</span>
            </div>
          </div>
        </div>

        <a
          href={`https://t.me/${telegramHandle.replace('@', '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-400 border border-sky-500/30 text-xs font-medium transition-all"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Ouvrir</span>
        </a>
      </div>

      {/* Telegram Message Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0e1621] select-text">
        <div className="text-center my-1">
          <span className="px-3 py-1 rounded-full bg-[#182533]/80 text-[#708499] text-[10px] font-mono">
            Aujourd'hui • Aperçu Live Telegram
          </span>
        </div>

        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div key={m.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl p-3 shadow-md relative ${
                  isUser
                    ? 'bg-[#2b5278] text-white rounded-br-none'
                    : 'bg-[#182533] text-[#e4ecf2] rounded-bl-none border border-[#243447]'
                }`}
              >
                {!isUser && (
                  <div className="flex items-center justify-between text-[11px] text-purple-400 font-bold mb-1">
                    <span>Aizen Bot</span>
                    <button
                      onClick={() => speakText(m.text)}
                      className="text-zinc-500 hover:text-purple-300 p-0.5"
                      title="Écouter la voix"
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                  </div>
                )}

                <div className="whitespace-pre-wrap leading-relaxed text-[12px] break-words">
                  {m.text}
                </div>

                <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-[#708499]">
                  <span>{m.time}</span>
                  {isUser && <CheckCheck className="w-3 h-3 text-sky-400" />}
                </div>
              </div>

              {/* Inline Telegram Keyboard Buttons */}
              {m.inlineButtons && m.inlineButtons.length > 0 && (
                <div className="grid grid-cols-2 gap-1.5 mt-2 w-full max-w-[85%]">
                  {m.inlineButtons.map((btn, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleButtonClick(btn.action)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#202f40] hover:bg-[#2b3e54] text-[#74a5d8] border border-[#2b3d52] font-medium text-[11px] transition-colors truncate flex items-center justify-center gap-1"
                    >
                      <span>{btn.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-2 p-2 text-[11px] text-[#6c7883] font-mono">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
            <span>Aizen Bot est en train d'écrire...</span>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* Telegram Input Bar */}
      <div className="bg-[#17212b] p-2.5 border-t border-[#232e3c] flex items-center gap-2 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend(input);
          }}
          placeholder="Tester une commande (ex: /quote, /shikai)..."
          className="flex-1 bg-[#0e1621] border border-[#243447] focus:border-purple-500/60 rounded-xl px-3 py-2 text-zinc-100 placeholder-[#6c7883] text-xs focus:outline-none"
        />

        <button
          onClick={() => handleSend(input)}
          disabled={!input.trim()}
          className="p-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-30 disabled:cursor-not-allowed text-white transition-all shrink-0"
          title="Envoyer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
