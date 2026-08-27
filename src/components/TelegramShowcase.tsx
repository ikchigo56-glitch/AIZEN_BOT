import React, { useState } from 'react';
import {
  Send,
  Sparkles,
  ExternalLink,
  Bot,
  Zap,
  Shield,
  MessageSquare,
  Users,
  Terminal,
  Copy,
  Check,
  Flame,
  Crown,
  Share2,
  ArrowRight,
  ShieldCheck,
  CheckCheck,
} from 'lucide-react';
import { aizenMukenAvatar, aizenBanner } from '../assets/images';
import { playTacticalBlip } from '../utils/audioUtils';

interface TelegramShowcaseProps {
  telegramHandle: string;
  soundEnabled: boolean;
}

export const TelegramShowcase: React.FC<TelegramShowcaseProps> = ({
  telegramHandle,
  soundEnabled,
}) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const telegramUrl = `https://t.me/${telegramHandle.replace('@', '')}`;

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    if (soundEnabled) playTacticalBlip('click');
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(telegramUrl);
    setCopiedLink(true);
    if (soundEnabled) playTacticalBlip('click');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const keyFeatures = [
    {
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      title: 'Réponses Ultra-Rapides 24/7',
      desc: 'Hébergé en continu, Aizen Bot répond instantanément à tous vos messages et commandes sur Telegram sans temps mort.',
    },
    {
      icon: <Crown className="w-5 h-5 text-purple-400" />,
      title: 'Intelligence & Stratégie Mastermind',
      desc: 'Capacités de réflexion tactique, assistance aux réflexions stratégiques, citations philosophiques et formulations logiques élégantes.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-cyan-400" />,
      title: 'Commandes & Lore Bleach Exclusifs',
      desc: 'Déclenchez Kyōka Suigetsu (/shikai), la transcendance Hōgyoku (/hollowfy), et accédez aux répliques cultes de Sosuke Aizen.',
    },
    {
      icon: <Users className="w-5 h-5 text-emerald-400" />,
      title: 'Groupes & Messages Privés',
      desc: 'Ajoutez Aizen Bot à vos groupes Telegram pour divertir votre communauté, animer les échanges ou discuter en tête-à-tête.',
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-blue-400" />,
      title: 'Claviers Interactifs Intégrés',
      desc: 'Navigation fluide grâce à des boutons tactiles directement dans Telegram pour déclencher les commandes en un simple clic.',
    },
    {
      icon: <Shield className="w-5 h-5 text-rose-400" />,
      title: 'Léger, Sécurisé & Sans Spam',
      desc: 'Respect des standards Telegram, expérience fluide et sans publicité pour une immersion totale dans le sanctuaire.',
    },
  ];

  const quickCommands = [
    {
      cmd: '/start',
      desc: "Lancer le bot et afficher le menu d'accueil interactif",
      example: 'Démarre la session Aizen Bot',
    },
    {
      cmd: '/quote',
      desc: "Recevoir une citation philosophique emblématique d'Aizen",
      example: "« L'admiration est l'état le plus éloigné... »",
    },
    {
      cmd: '/strategy',
      desc: 'Obtenir une analyse tactique structurée en 3 phases',
      example: 'Génère un plan de maître',
    },
    {
      cmd: '/shikai',
      desc: "Invoquer l'hypnose absolue (Shatter, Kyōka Suigetsu)",
      example: 'Illusion totale des 5 sens',
    },
    {
      cmd: '/status',
      desc: 'Consulter la pression spirituelle et la disponibilité du serveur',
      example: 'Reiatsu 100% • 24/7 En Ligne',
    },
    {
      cmd: '/help',
      desc: "Ouvrir le guide complet des commandes et fonctionnalités",
      example: 'Documentation et astuces',
    },
  ];

  return (
    <div className="space-y-16 pb-20 max-w-6xl mx-auto">
      {/* Hero Showcase Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-purple-950/40 via-zinc-900/70 to-zinc-950 border border-purple-500/30 p-6 sm:p-10 md:p-12 shadow-2xl backdrop-blur-md">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Telegram Verified Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>BOT TELEGRAM OFFICIEL • {telegramHandle}</span>
            </div>

            {/* Main Title */}
            <div className="space-y-3">
              <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-black tracking-wide text-zinc-100 uppercase">
                AIZEN <span className="text-purple-400">BOT</span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 font-sans max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Le bot Telegram suprême inspiré par Sosuke Aizen. Maîtrise stratégique, répliques cultes de Bleach, commandes immersives et disponibilité 24/7 au creux de votre main.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                id="main-cta-telegram"
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-sky-950/60 hover:scale-[1.03] transition-all"
              >
                <Send className="w-5 h-5 fill-current" />
                <span>Ouvrir sur Telegram</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={copyShareLink}
                className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 text-sm font-medium transition-all"
                title="Copier le lien direct Telegram"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                <span>{copiedLink ? 'Lien copié !' : 'Partager le Bot'}</span>
              </button>
            </div>

            {/* Direct Link Display */}
            <div className="flex items-center justify-center lg:justify-start gap-2 pt-1 text-xs text-zinc-400 font-mono">
              <span>Lien direct :</span>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <span>{telegramUrl}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Quick stats / Highlights */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-zinc-800/80 max-w-lg mx-auto lg:mx-0 text-center font-mono">
              <div className="p-3 rounded-2xl bg-zinc-950/60 border border-zinc-800/60">
                <div className="text-purple-400 font-bold text-base sm:text-lg">24/7</div>
                <div className="text-[10px] text-zinc-500 uppercase font-sans">En ligne</div>
              </div>
              <div className="p-3 rounded-2xl bg-zinc-950/60 border border-zinc-800/60">
                <div className="text-purple-400 font-bold text-base sm:text-lg">&lt; 15ms</div>
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Latence</div>
              </div>
              <div className="p-3 rounded-2xl bg-zinc-950/60 border border-zinc-800/60">
                <div className="text-purple-400 font-bold text-base sm:text-lg">100%</div>
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Reiatsu</div>
              </div>
            </div>
          </div>

          {/* Right Hero: Aizen Avatar & Muken Photo Showcase with Glowing Aura */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative group">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-3 bg-gradient-to-r from-purple-600 via-sky-600 to-purple-800 rounded-full blur-2xl opacity-70 group-hover:opacity-100 transition duration-1000 animate-pulse" />

              {/* Central Round Avatar (Muken Aizen) */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2 bg-gradient-to-b from-purple-500 via-zinc-900 to-zinc-950 shadow-2xl overflow-hidden border-2 border-purple-400/70">
                <img
                  src={aizenMukenAvatar}
                  alt="Aizen Bot Profile"
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Badges */}
              <div className="absolute -bottom-2 -left-2 px-3.5 py-2 rounded-2xl bg-zinc-900/95 border border-purple-500/50 text-purple-300 text-xs font-mono shadow-2xl flex items-center gap-2">
                <Flame className="w-4 h-4 text-purple-400 animate-pulse" />
                <span>Pression Spirituelle 100%</span>
              </div>

              <div className="absolute top-2 -right-2 px-3.5 py-2 rounded-2xl bg-sky-950/95 border border-sky-500/50 text-sky-300 text-xs font-mono shadow-2xl flex items-center gap-2">
                <Send className="w-4 h-4 text-sky-400 fill-current" />
                <span>Telegram Verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Telegram Visual Interface Showcase (Static Mockup Preview) */}
      <section className="space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-purple-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>APERÇU DE L'EXPÉRIENCE TELEGRAM</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-zinc-100">
            À Quoi Ressemble AIZEN BOT sur Telegram ?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Une interface épurée avec messages formatés, citations immersives et boutons interactifs pour une navigation instantanée.
          </p>
        </div>

        {/* Telegram Mockup Card */}
        <div className="max-w-xl mx-auto rounded-3xl bg-[#0f141c] border border-zinc-800 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-[#17212b] px-4 py-3.5 border-b border-[#232e3c] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={aizenMukenAvatar}
                  alt="Aizen Avatar"
                  className="w-10 h-10 rounded-full object-cover border border-purple-500/50"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#17212b] rounded-full" />
              </div>

              <div>
                <div className="flex items-center gap-1.5 font-bold text-sm text-zinc-100">
                  <span>Aizen Bot</span>
                  <span className="px-1.5 py-0.2 rounded bg-purple-900/70 text-purple-300 text-[10px] font-mono border border-purple-700/50">
                    BOT
                  </span>
                </div>
                <div className="text-[11px] text-[#6c7883] font-mono">
                  {telegramHandle} • <span className="text-emerald-400">en ligne</span>
                </div>
              </div>
            </div>

            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-medium text-xs shadow transition-all"
            >
              <Send className="w-3 h-3 fill-current" />
              <span>Ouvrir</span>
            </a>
          </div>

          {/* Chat Mockup Body */}
          <div className="p-4 sm:p-6 space-y-4 bg-[#0e1621]">
            {/* User message */}
            <div className="flex flex-col items-end">
              <div className="max-w-[80%] rounded-2xl rounded-br-none bg-[#2b5278] text-white p-3 text-xs shadow">
                <div className="font-mono font-semibold text-sky-200">/start</div>
                <div className="flex justify-end gap-1 mt-1 text-[9px] text-sky-300/80">
                  <span>12:00</span>
                  <CheckCheck className="w-3 h-3 text-sky-300" />
                </div>
              </div>
            </div>

            {/* Bot message with interactive buttons */}
            <div className="flex flex-col items-start">
              <div className="max-w-[90%] rounded-2xl rounded-bl-none bg-[#182533] text-[#e4ecf2] p-4 text-xs shadow border border-[#243447] space-y-2">
                <div className="font-bold text-purple-400 text-xs">Aizen Bot</div>
                <p className="leading-relaxed">
                  👋 Bienvenue dans le sanctuaire d'<strong>AIZEN BOT</strong>.<br /><br />
                  « Depuis quand aviez-vous l'impression que vous n'étiez pas destiné à me rejoindre ? »<br /><br />
                  Je suis votre bot d'élite pour la stratégie, les citations, et la puissance.
                </p>
                <div className="text-right text-[9px] text-[#708499]">12:00</div>
              </div>

              {/* Inline Buttons Showcase */}
              <div className="grid grid-cols-2 gap-2 mt-2.5 w-full max-w-[90%] font-medium text-[11px]">
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-[#202f40] hover:bg-[#2b3e54] text-[#74a5d8] border border-[#2b3d52] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>⚔️ Stratégie</span>
                </a>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-[#202f40] hover:bg-[#2b3e54] text-[#74a5d8] border border-[#2b3d52] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>📜 Citation Culte</span>
                </a>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-[#202f40] hover:bg-[#2b3e54] text-[#74a5d8] border border-[#2b3d52] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>🔮 Kyōka Suigetsu</span>
                </a>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-[#202f40] hover:bg-[#2b3e54] text-[#74a5d8] border border-[#2b3d52] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>⚡ Diagnostic</span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer CTA inside frame */}
          <div className="bg-[#17212b] p-3.5 text-center border-t border-[#232e3c]">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-sky-400 hover:text-sky-300 font-semibold"
            >
              <span>Accéder à toutes les fonctionnalités sur Telegram</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Banner / Visual Quote Showcase */}
      <section className="relative rounded-3xl overflow-hidden border border-purple-500/30 shadow-2xl">
        <img
          src={aizenBanner}
          alt="Aizen Bot Hueco Mundo Banner"
          className="w-full h-52 sm:h-64 md:h-80 object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent flex flex-col justify-end p-6 sm:p-10">
          <blockquote className="font-cinzel text-base sm:text-xl md:text-2xl text-zinc-100 font-bold max-w-2xl leading-relaxed italic">
            « L'admiration est l'état le plus éloigné de la compréhension. Rejoignez Aizen Bot pour transcender vos limites. »
          </blockquote>
          <div className="text-xs font-mono text-purple-400 mt-2">
            — Sosuke Aizen • {telegramHandle}
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-purple-400 text-xs font-mono">
            <Bot className="w-3.5 h-3.5" />
            <span>FONCTIONNALITÉS CLÉS</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-zinc-100">
            Pourquoi Adopter AIZEN BOT ?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Pensé pour offrir une expérience fluide, engageante et mémorable sur Telegram.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {keyFeatures.map((feat, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-purple-500/40 hover:bg-zinc-900 transition-all space-y-3 shadow-lg"
            >
              <div className="w-11 h-11 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                {feat.icon}
              </div>
              <h3 className="font-cinzel font-bold text-sm text-zinc-100">
                {feat.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Commands Guide */}
      <section className="p-6 md:p-8 rounded-3xl bg-zinc-900/70 border border-zinc-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h3 className="font-cinzel text-xl font-bold text-zinc-100 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-purple-400" />
              Commandes Disponibles sur Telegram
            </h3>
            <p className="text-xs text-zinc-400 font-mono mt-1">
              Cliquez pour copier la commande et collez-la directement dans votre discussion Telegram avec @{telegramHandle.replace('@', '')}.
            </p>
          </div>

          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md shadow-purple-950"
          >
            <Send className="w-3.5 h-3.5 fill-current" />
            <span>Tester sur Telegram</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 font-mono text-xs">
          {quickCommands.map((item) => (
            <div
              key={item.cmd}
              onClick={() => copyCommand(item.cmd)}
              className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 hover:border-purple-500/40 cursor-pointer flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="font-bold text-purple-300 bg-purple-950/80 border border-purple-800/50 px-2.5 py-1 rounded-lg">
                  {item.cmd}
                </span>
                <div>
                  <div className="text-zinc-200 font-sans text-xs font-medium">{item.desc}</div>
                  <div className="text-[10px] text-zinc-500 font-mono mt-0.5">{item.example}</div>
                </div>
              </div>

              <div className="opacity-60 group-hover:opacity-100 text-zinc-400 p-1.5">
                {copiedCmd === item.cmd ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-950/60 via-zinc-900 to-sky-950/60 border border-purple-500/40 shadow-2xl space-y-5">
        <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-purple-400/60 shadow-xl">
          <img
            src={aizenMukenAvatar}
            alt="Aizen Icon"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-zinc-100">
          Rejoignez AIZEN BOT sur Telegram
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed">
          Ajoutez gratuitement Aizen Bot à vos discussions privées ou à vos groupes Telegram en un seul clic et profitez de toute sa puissance.
        </p>

        <div className="pt-2">
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-bold text-base shadow-2xl shadow-sky-950/60 hover:scale-105 transition-all"
          >
            <Send className="w-5 h-5 fill-current" />
            <span>Ouvrir @{telegramHandle.replace('@', '')} sur Telegram</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};
