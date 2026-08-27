import React, { useState } from 'react';
import {
  Send,
  ExternalLink,
  Film,
  Music,
  Image as ImageIcon,
  Search,
  Radio,
  Star,
  Bell,
  Bot,
  Terminal,
  Copy,
  Check,
  Flame,
  Crown,
  Share2,
  ArrowRight,
  Phone,
  User,
  Briefcase,
  Layers,
  Sparkles,
  MessageCircle,
  Clock,
  Heart,
  CheckCheck,
} from 'lucide-react';
import { aizenMukenAvatar, aizenCaptainCard, ichigoCreatorCard, aizenBanner } from '../assets/images';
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
  const [activeCategory, setActiveCategory] = useState<'all' | 'anime' | 'dl' | 'images' | 'fav' | 'tools'>('all');

  const telegramUrl = `https://t.me/${telegramHandle.replace('@', '')}`;
  const whatsappUrl = 'https://wa.me/24174085772';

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

  // Exact categories & commands from the screenshots
  const commandSections = [
    {
      id: 'anime',
      title: 'Anime',
      icon: <Film className="w-4 h-4 text-purple-400" />,
      color: 'border-purple-500/40 text-purple-300 bg-purple-950/40',
      commands: [
        { cmd: '/recherche <nom>', desc: 'Chercher un anime', example: 'ex: /recherche Bleach' },
        { cmd: '/random', desc: 'Anime aléatoire', example: 'Découvrir une pépite' },
        { cmd: '/top', desc: 'Top animes du moment', example: 'Classement populaire' },
      ],
    },
    {
      id: 'dl',
      title: 'Téléchargements & Médias',
      icon: <Music className="w-4 h-4 text-sky-400" />,
      color: 'border-sky-500/40 text-sky-300 bg-sky-950/40',
      commands: [
        { cmd: '/n <nom>', desc: 'Rechercher épisode, film ou série', example: 'ex: /n Bleach TYBW' },
        { cmd: '/dl <lien>', desc: 'Télécharger lien TikTok/YouTube', example: 'ex: /dl https://vm.tiktok.com/...' },
        { cmd: '/song <titre>', desc: 'Télécharger une chanson en MP3', example: 'ex: /song Number One Bleach' },
        { cmd: '/op <anime>', desc: 'Trouver un opening', example: 'ex: /op Jujutsu Kaisen' },
        { cmd: '/ed <anime>', desc: 'Trouver un ending', example: 'ex: /ed Naruto Shippuden' },
        { cmd: '/amv <anime>', desc: 'Trouver un AMV', example: 'ex: /amv Aizen vs Gotei 13' },
      ],
    },
    {
      id: 'images',
      title: 'Images & IA',
      icon: <ImageIcon className="w-4 h-4 text-amber-400" />,
      color: 'border-amber-500/40 text-amber-300 bg-amber-950/40',
      commands: [
        { cmd: '/img <description>', desc: 'Générer une image avec l\'IA', example: 'ex: /img Aizen sur le trône de Las Noches' },
        { cmd: '/ia <question>', desc: 'Parler avec l\'IA directement', example: 'ex: /ia Quelle est la faiblesse de Kyoka Suigetsu ?' },
        { cmd: '/clear', desc: 'Effacer ton historique de conversation IA', example: 'Réinitialiser la mémoire' },
      ],
    },
    {
      id: 'fav',
      title: 'Favoris & Top Personnel',
      icon: <Star className="w-4 h-4 text-emerald-400" />,
      color: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/40',
      commands: [
        { cmd: '/fav <anime> [note]', desc: 'Ajouter un favori', example: 'ex: /fav Bleach 10' },
        { cmd: '/note <anime> <1-10>', desc: 'Noter un anime', example: 'ex: /note Naruto 9' },
        { cmd: '/montop', desc: 'Voir ton classement personnel', example: 'Ton tableau des meilleurs animes' },
        { cmd: '/mesfavs', desc: 'Voir tous tes favoris enregistrés', example: 'Ta liste d\'animes de cœur' },
      ],
    },
    {
      id: 'tools',
      title: 'Outils & Utilitaires',
      icon: <Bot className="w-4 h-4 text-rose-400" />,
      color: 'border-rose-500/40 text-rose-300 bg-rose-950/40',
      commands: [
        { cmd: '/rappel <duree> <texte>', desc: 'Créer un rappel (ex: 20min)', example: 'ex: /rappel 20min regarder nouvel épisode' },
        { cmd: '/menu', desc: 'Ouvrir le menu interactif', example: 'Boutons et raccourcis rapides' },
        { cmd: '/creator', desc: 'Informations sur le créateur du bot', example: 'Oyougou Daniel (Ichigo)' },
        { cmd: '/info', desc: 'Informations du bot', example: 'Détails et version' },
        { cmd: '/ping', desc: 'Vérifier la réactivité du bot', example: 'Vitesse de réponse' },
        { cmd: '/time', desc: 'Date et heure du serveur', example: 'Horloge synchronisée' },
        { cmd: '/chatid', desc: 'Afficher ton ID Telegram', example: 'Identifiant unique' },
      ],
    },
  ];

  const filteredSections = activeCategory === 'all'
    ? commandSections
    : commandSections.filter((s) => s.id === activeCategory);

  return (
    <div className="space-y-16 pb-20 max-w-6xl mx-auto">
      {/* 1. Hero Showcase Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-purple-950/50 via-zinc-900/80 to-zinc-950 border border-purple-500/40 p-6 sm:p-10 md:p-12 shadow-2xl backdrop-blur-md">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Telegram Verified Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/90 border border-purple-500/50 text-purple-300 text-xs font-mono shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>BOT TELEGRAM OFFICIEL • {telegramHandle}</span>
            </div>

            {/* Main Title & Subtitle from /start */}
            <div className="space-y-3">
              <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-black tracking-wide text-zinc-100 uppercase">
                AIZEN <span className="text-purple-400">BOT</span>
              </h1>
              <p className="text-base sm:text-lg text-purple-200/90 font-medium">
                « Ton pote anime, IA et téléchargements. »
              </p>
              <p className="text-xs sm:text-sm text-zinc-300 font-sans max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Créé par <strong className="text-zinc-100">Oyougou Daniel</strong> aka <strong className="text-purple-300">Ichigo Kurosaki ⚔️</strong>. Téléchargements YouTube & TikTok, MP3, recherche d'animes, IA Gemini, génération d'images, rappels et musiques.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                id="hero-cta-telegram"
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-sky-950/60 hover:scale-[1.03] transition-all"
              >
                <Send className="w-5 h-5 fill-current" />
                <span>Lancer Aizen sur Telegram</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={copyShareLink}
                className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 text-sm font-medium transition-all shadow-md"
                title="Copier le lien direct du bot"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                <span>{copiedLink ? 'Lien copié !' : 'Partager'}</span>
              </button>
            </div>

            {/* Direct Link */}
            <div className="flex items-center justify-center lg:justify-start gap-2 pt-1 text-xs text-zinc-400 font-mono">
              <span>Lien direct Telegram :</span>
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

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-zinc-800/80 max-w-lg mx-auto lg:mx-0 text-center font-mono">
              <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800/70">
                <div className="text-purple-400 font-bold text-base sm:text-lg">24/7</div>
                <div className="text-[10px] text-zinc-500 uppercase font-sans">En ligne</div>
              </div>
              <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800/70">
                <div className="text-purple-400 font-bold text-base sm:text-lg">Full-IA</div>
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Gemini & DL</div>
              </div>
              <div className="p-3 rounded-2xl bg-zinc-950/70 border border-zinc-800/70">
                <div className="text-purple-400 font-bold text-base sm:text-lg">Gratuit</div>
                <div className="text-[10px] text-zinc-500 uppercase font-sans">Accès direct</div>
              </div>
            </div>
          </div>

          {/* Right Hero: Aizen Avatar with Glowing Aura */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative group">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-3 bg-gradient-to-r from-purple-600 via-sky-600 to-purple-800 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse" />

              {/* Central Avatar */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2 bg-gradient-to-b from-purple-500 via-zinc-900 to-zinc-950 shadow-2xl overflow-hidden border-2 border-purple-400/80">
                <img
                  src={aizenMukenAvatar}
                  alt="Aizen Bot Avatar"
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Badges */}
              <div className="absolute -bottom-2 -left-2 px-3.5 py-2 rounded-2xl bg-zinc-900/95 border border-purple-500/50 text-purple-300 text-xs font-mono shadow-2xl flex items-center gap-2">
                <Flame className="w-4 h-4 text-purple-400 animate-pulse" />
                <span>Aizen_bot • 100% Reiatsu</span>
              </div>

              <div className="absolute top-2 -right-2 px-3.5 py-2 rounded-2xl bg-sky-950/95 border border-sky-500/50 text-sky-300 text-xs font-mono shadow-2xl flex items-center gap-2">
                <Send className="w-4 h-4 text-sky-400 fill-current" />
                <span>@Hydro_silverbot</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Real Telegram Screenshots Showcase (Directly like user's photos) */}
      <section className="space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-purple-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>APERÇUS OFFICIELS DE L'APPLICATION</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-zinc-100">
            L'Expérience Réelle d'AIZEN BOT
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Retrouvez exactement les messages, illustrations et cartes interactives telles qu'elles apparaissent dans Telegram.
          </p>
        </div>

        {/* 2 Featured Telegram Cards: /start & /creator */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Card 1: /start Screen */}
          <div className="rounded-3xl bg-[#0f141c] border border-zinc-800/90 shadow-2xl overflow-hidden flex flex-col">
            {/* Telegram Header Bar */}
            <div className="bg-[#17212b] px-4 py-3 border-b border-[#232e3c] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={aizenMukenAvatar}
                  alt="Aizen_bot"
                  className="w-8 h-8 rounded-full object-cover border border-purple-500/50"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-bold text-xs text-zinc-100 flex items-center gap-1">
                    <span>Aizen_bot</span>
                    <span className="text-[10px] text-purple-300 font-mono">bot</span>
                  </div>
                  <div className="text-[10px] text-[#6c7883]">Aperçu /start</div>
                </div>
              </div>

              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#202f40] text-sky-400">
                /start
              </span>
            </div>

            {/* Content Body */}
            <div className="p-4 sm:p-5 bg-[#0e1621] space-y-4 flex-1">
              {/* Anime Card Image */}
              <div className="relative rounded-2xl overflow-hidden border border-purple-500/40 shadow-lg">
                <img
                  src={aizenCaptainCard}
                  alt="Captain Aizen"
                  className="w-full h-64 sm:h-72 object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 text-right">
                  <span className="text-[10px] font-mono text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800/50">
                    Capitaine Sosuke Aizen
                  </span>
                </div>
              </div>

              {/* Exact Text from /start */}
              <div className="rounded-2xl bg-[#182533] p-4 text-xs text-[#e4ecf2] border border-[#243447] space-y-3 font-sans leading-relaxed">
                <div className="text-sm font-bold text-zinc-100 flex items-center gap-1.5">
                  <span>Yo Ichigo</span>
                  <span>👋🔥</span>
                </div>

                <p>
                  C'est moi, <strong>Aizen</strong> — ton pote anime, IA et telechargements.<br />
                  Cree par <strong className="text-purple-300">Oyougou Daniel</strong> aka <strong className="text-zinc-100">Ichigo Kurosaki ⚔️</strong>
                </p>

                <div className="pt-1 space-y-1.5 font-mono text-[11px]">
                  <div className="text-purple-300 font-sans font-bold">Voila ce que je sais faire :</div>
                  <div className="flex items-center gap-2">🎬 <span><strong>/dl</strong> — Telecharger TikTok/YouTube</span></div>
                  <div className="flex items-center gap-2">🎵 <span><strong>/song</strong> — Chanson en MP3</span></div>
                  <div className="flex items-center gap-2">🖼️ <span><strong>/img</strong> — Generer une image</span></div>
                  <div className="flex items-center gap-2">🔍 <span><strong>/n</strong> — Chercher un anime/film/serie</span></div>
                  <div className="flex items-center gap-2">📻 <span><strong>/op</strong> <strong>/ed</strong> <strong>/amv</strong> — Openings, Endings, AMVs</span></div>
                  <div className="flex items-center gap-2">💬 <span>Parle-moi directement aussi, je reponds !</span></div>
                </div>

                <div className="pt-2 text-zinc-300 font-sans flex items-center justify-between border-t border-[#243447]">
                  <span>Sdk bro, je suis la pour toi 😎</span>
                  <span className="text-[9px] text-[#708499] font-mono">08:46</span>
                </div>
              </div>
            </div>

            {/* Telegram Footer Button */}
            <div className="p-3 bg-[#17212b] border-t border-[#232e3c] text-center">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors shadow"
              >
                <Send className="w-3.5 h-3.5 fill-current" />
                <span>Tester /start sur Telegram</span>
              </a>
            </div>
          </div>

          {/* Card 2: /creator Screen */}
          <div className="rounded-3xl bg-[#0f141c] border border-zinc-800/90 shadow-2xl overflow-hidden flex flex-col">
            {/* Telegram Header Bar */}
            <div className="bg-[#17212b] px-4 py-3 border-b border-[#232e3c] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={aizenMukenAvatar}
                  alt="Aizen_bot"
                  className="w-8 h-8 rounded-full object-cover border border-purple-500/50"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-bold text-xs text-zinc-100 flex items-center gap-1">
                    <span>Aizen_bot</span>
                    <span className="text-[10px] text-purple-300 font-mono">bot</span>
                  </div>
                  <div className="text-[10px] text-[#6c7883]">Aperçu /creator</div>
                </div>
              </div>

              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#202f40] text-sky-400">
                /creator
              </span>
            </div>

            {/* Content Body */}
            <div className="p-4 sm:p-5 bg-[#0e1621] space-y-4 flex-1">
              {/* Anime Card Image (Ichigo TYBW Dual Blade) */}
              <div className="relative rounded-2xl overflow-hidden border border-purple-500/40 shadow-lg">
                <img
                  src={ichigoCreatorCard}
                  alt="Ichigo Kurosaki Creator Card"
                  className="w-full h-64 sm:h-72 object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800/50">
                    Ichigo Kurosaki • Créateur
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono">
                    WhatsApp Disponible
                  </span>
                </div>
              </div>

              {/* Exact Text from /creator */}
              <div className="rounded-2xl bg-[#182533] p-4 text-xs text-[#e4ecf2] border border-[#243447] space-y-3 font-sans leading-relaxed">
                <div className="text-sm font-bold text-zinc-100 flex items-center gap-2 border-b border-[#243447] pb-2">
                  <span className="text-purple-400">⚔️</span>
                  <span>Createur du bot</span>
                </div>

                <div className="space-y-2 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span>👤</span>
                    <span><strong>Nom:</strong> Oyougou Daniel</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🎭</span>
                    <span><strong>Pseudo:</strong> Ichigo Kurosaki</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>💼</span>
                    <span><strong>Metier:</strong> Developpeur Full-Stack</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>📱</span>
                    <span><strong>WhatsApp:</strong></span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:underline font-bold"
                    >
                      +24174085772
                    </a>
                  </div>
                </div>

                <p className="pt-2 text-zinc-300 italic text-[11px] border-t border-[#243447]">
                  Aizen a ete cree par ce guerrier avec passion et expertise. 🔥
                </p>
                <div className="text-right text-[9px] text-[#708499] font-mono">09:00</div>
              </div>
            </div>

            {/* WhatsApp Contact Action */}
            <div className="p-3 bg-[#17212b] border-t border-[#232e3c] flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Contacter Daniel sur WhatsApp</span>
              </a>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#202f40] hover:bg-[#2b3e54] text-sky-400 border border-[#2b3d52] transition-colors"
                title="Ouvrir Telegram"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Command Directory (Exact Guide Rapide - Aizen) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-purple-400 text-xs font-mono">
              <Terminal className="w-3.5 h-3.5" />
              <span>GUIDE RAPIDE - AIZEN</span>
            </div>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-zinc-100 mt-1">
              Toutes les Commandes du Bot
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Cliquez sur une commande pour la copier instantanément et l'envoyer dans Telegram.
            </p>
          </div>

          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 text-white text-xs font-bold shadow-lg hover:scale-105 transition-all shrink-0"
          >
            <Send className="w-3.5 h-3.5 fill-current" />
            <span>Tester @{telegramHandle.replace('@', '')}</span>
          </a>
        </div>

        {/* Filter Categories Bar */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            Toutes les commandes
          </button>
          <button
            onClick={() => setActiveCategory('anime')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'anime'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            🎬 Anime
          </button>
          <button
            onClick={() => setActiveCategory('dl')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'dl'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            📥 Téléchargements & MP3
          </button>
          <button
            onClick={() => setActiveCategory('images')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'images'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            🖼️ Images & IA
          </button>
          <button
            onClick={() => setActiveCategory('fav')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'fav'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            ⭐ Favoris & Top
          </button>
          <button
            onClick={() => setActiveCategory('tools')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'tools'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            ⚙️ Outils & Rappels
          </button>
        </div>

        {/* Command Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSections.map((sec) => (
            <div
              key={sec.id}
              className="p-5 rounded-3xl bg-zinc-900/70 border border-zinc-800/90 shadow-xl space-y-4"
            >
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
                <div className="p-2 rounded-xl bg-zinc-950 border border-zinc-800">
                  {sec.icon}
                </div>
                <h3 className="font-cinzel font-bold text-sm text-zinc-100">
                  {sec.title}
                </h3>
              </div>

              <div className="space-y-2 font-mono text-xs">
                {sec.commands.map((c) => (
                  <div
                    key={c.cmd}
                    onClick={() => copyCommand(c.cmd.split(' ')[0])}
                    className="p-3 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-purple-500/50 cursor-pointer flex items-center justify-between group transition-all"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-lg border font-bold ${sec.color}`}>
                          {c.cmd}
                        </span>
                        <span className="text-zinc-300 font-sans text-xs font-medium">
                          {c.desc}
                        </span>
                      </div>
                      <div className="text-[10px] text-zinc-500 font-mono pl-1">
                        {c.example}
                      </div>
                    </div>

                    <div className="opacity-50 group-hover:opacity-100 text-zinc-400 p-1">
                      {copiedCmd === c.cmd.split(' ')[0] ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Creator Profile Spotlight (Daniel Oyougou) */}
      <section className="relative rounded-3xl overflow-hidden border border-purple-500/30 bg-gradient-to-r from-zinc-950 via-purple-950/40 to-zinc-950 p-6 sm:p-10 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border-2 border-purple-400/60 shadow-2xl">
                <img
                  src={ichigoCreatorCard}
                  alt="Oyougou Daniel"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-xl bg-emerald-950 border border-emerald-500/50 text-emerald-300 text-xs font-mono flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Créateur Actif</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
              <Crown className="w-3.5 h-3.5 text-purple-400" />
              <span>DÉVELOPPEUR & ARCHITECTE DU BOT</span>
            </div>

            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-zinc-100">
              Oyougou Daniel (Ichigo Kurosaki)
            </h3>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans max-w-xl">
              Développeur Full-Stack passionné d'intelligence artificielle et d'univers manga. Aizen Bot a été entièrement conçu pour offrir aux fans d'anime un compagnon tout-en-un rapide, puissant et gratuit sur Telegram.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Discuter sur WhatsApp (+24174085772)</span>
              </a>

              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium transition-all"
              >
                <Send className="w-4 h-4 fill-current text-sky-400" />
                <span>Tester Aizen Bot</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA */}
      <section className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-950/70 via-zinc-900 to-sky-950/70 border border-purple-500/50 shadow-2xl space-y-5">
        <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-purple-400/70 shadow-2xl">
          <img
            src={aizenMukenAvatar}
            alt="Aizen Icon"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-zinc-100">
          Prêt à Rejoindre AIZEN BOT ?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed">
          Ajoutez gratuitement Aizen Bot à vos discussions privées ou à vos groupes Telegram en un seul clic et commencez à télécharger, générer des images et discuter avec l'IA.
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
