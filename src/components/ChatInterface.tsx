import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Copy,
  Check,
  Volume2,
  Mic,
  MicOff,
  RotateCcw,
  Download,
  Trash2,
  Terminal,
  Zap,
  Flame,
  CornerDownRight,
  HelpCircle,
} from 'lucide-react';
import { ChatMessage, PersonaConfig } from '../types';
import { BOT_COMMANDS } from '../data/aizenData';
import { speakText, stopSpeaking, playTacticalBlip } from '../utils/audioUtils';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  isLoading: boolean;
  activePersona: PersonaConfig;
  spiritualPressure: number;
  onClearChat: () => void;
  onSelectSuggestion: (s: string) => void;
  soundEnabled: boolean;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  isLoading,
  activePersona,
  spiritualPressure,
  onClearChat,
  onSelectSuggestion,
  soundEnabled,
}) => {
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [slashSuggestions, setSlashSuggestions] = useState<typeof BOT_COMMANDS>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle Slash suggestions
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInput(val);

    if (val.startsWith('/')) {
      const match = val.toLowerCase();
      const filtered = BOT_COMMANDS.filter((c) => c.command.toLowerCase().startsWith(match));
      setSlashSuggestions(filtered);
    } else {
      setSlashSuggestions([]);
    }
  };

  const handleSlashSelect = (cmd: string) => {
    setInput(cmd + ' ');
    setSlashSuggestions([]);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const msg = input.trim();
    setInput('');
    setSlashSuggestions([]);

    if (soundEnabled) {
      if (msg.startsWith('/')) {
        playTacticalBlip('command');
      } else {
        playTacticalBlip('click');
      }
    }

    await onSendMessage(msg);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (text: string, id: string) => {
    if (speakingMsgId === id) {
      stopSpeaking();
      setSpeakingMsgId(null);
    } else {
      setSpeakingMsgId(id);
      speakText(text, () => setSpeakingMsgId(null));
    }
  };

  // Speech to Text Web API
  const toggleSpeechRecognition = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.warn('Speech recognition start error:', err);
      setIsListening(false);
    }
  };

  const exportChatHistory = () => {
    const text = messages
      .map((m) => `[${m.timestamp}] ${m.role.toUpperCase()}: ${m.content}\n`)
      .join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aizen_bot_chat_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-130px)] max-w-5xl mx-auto w-full bg-zinc-950/60 rounded-2xl border border-zinc-800/80 overflow-hidden shadow-2xl backdrop-blur-sm">
      {/* Chat Sub-Header / Aura & Actions */}
      <div className="px-4 py-2.5 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-cinzel text-zinc-300">
            <Bot className="w-4 h-4 text-purple-400" />
            <span className="font-semibold">{activePersona.name}</span>
          </div>

          {/* Spiritual Pressure Meter */}
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-950/40 border border-purple-800/40 text-[11px] text-purple-300">
            <Flame className="w-3 h-3 text-purple-400 animate-pulse" />
            <span>Reiatsu: {spiritualPressure}%</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="export-chat-btn"
            onClick={exportChatHistory}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 transition-colors"
            title="Export chat as text log"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <button
            id="clear-chat-btn"
            onClick={onClearChat}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-red-950/40 hover:text-red-300 text-zinc-400 transition-colors"
            title="Clear conversation"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Purge</span>
          </button>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 font-sans text-sm">
        {messages.map((msg) => {
          const isBot = msg.role === 'bot';
          const isSystem = msg.role === 'system';

          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center my-2">
                <div className="px-3 py-1 rounded-lg bg-purple-950/40 border border-purple-800/40 text-purple-300 text-xs font-mono flex items-center gap-1.5">
                  <Terminal className="w-3 h-3" />
                  <span>{msg.content}</span>
                </div>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex gap-3 sm:gap-4 ${isBot ? 'justify-start' : 'justify-end'} group`}
            >
              {isBot && (
                <div className="shrink-0 w-8 h-8 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-300 flex items-center justify-center shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 transition-all ${
                  isBot
                    ? 'bg-zinc-900/90 border border-zinc-800/90 text-zinc-200 shadow-lg shadow-black/40'
                    : 'bg-purple-900/40 border border-purple-500/30 text-purple-100'
                }`}
              >
                {/* Message Header */}
                <div className="flex items-center justify-between gap-4 mb-1.5 pb-1 border-b border-zinc-800/50 text-[11px] text-zinc-400">
                  <span className="font-semibold font-cinzel text-purple-300">
                    {isBot ? activePersona.name : 'Mastermind Operative'}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">{msg.timestamp}</span>
                </div>

                {/* Content Rendering */}
                <div className="whitespace-pre-wrap leading-relaxed text-sm selection:bg-purple-600/40">
                  {msg.content}
                </div>

                {/* Bot Message Actions */}
                {isBot && (
                  <div className="mt-3 pt-2 border-t border-zinc-800/40 flex items-center justify-between text-xs text-zinc-400">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => copyToClipboard(msg.content, msg.id)}
                        className="p-1 rounded hover:bg-zinc-800 hover:text-zinc-200 transition-colors"
                        title="Copy message"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        onClick={() => handleSpeak(msg.content, msg.id)}
                        className={`p-1 rounded hover:bg-zinc-800 transition-colors ${
                          speakingMsgId === msg.id ? 'text-purple-400 animate-pulse' : 'hover:text-zinc-200'
                        }`}
                        title="Voice readout"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-[10px] font-mono text-zinc-500">
                      Kyōka Suigetsu Engine
                    </span>
                  </div>
                )}
              </div>

              {!isBot && (
                <div className="shrink-0 w-8 h-8 rounded-xl bg-purple-900/50 border border-purple-500/30 text-purple-200 flex items-center justify-center shadow-md">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-300 flex items-center justify-center animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex items-center gap-2 text-xs font-mono text-purple-300">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
              <span>Aizen is calculating all possible futures...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      <div className="px-4 py-2 border-t border-zinc-800/60 bg-zinc-900/40 flex items-center gap-2 overflow-x-auto text-xs no-scrollbar">
        <span className="text-zinc-500 shrink-0 flex items-center gap-1 font-mono text-[11px]">
          <Sparkles className="w-3 h-3 text-purple-400" /> Prompts:
        </span>
        {[
          '/strategy deploy resilient distributed system',
          '/quote',
          '/shikai',
          '/status',
          'Explain why admiration is the furthest state from understanding',
          'Review my code architecture strategy'
        ].map((sug, i) => (
          <button
            key={i}
            onClick={() => onSelectSuggestion(sug)}
            className="shrink-0 px-2.5 py-1 rounded-full bg-zinc-800/80 hover:bg-purple-950/60 hover:text-purple-300 hover:border-purple-500/30 border border-zinc-700/60 text-zinc-300 transition-colors font-mono text-[11px]"
          >
            {sug}
          </button>
        ))}
      </div>

      {/* Input Area with Slash Autocomplete */}
      <div className="p-4 bg-zinc-950 border-t border-zinc-800 relative">
        {/* Slash Command Suggestions Box */}
        {slashSuggestions.length > 0 && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-zinc-900 border border-purple-500/40 rounded-xl shadow-2xl p-1.5 max-h-48 overflow-y-auto z-20 font-mono text-xs">
            <div className="px-2 py-1 text-[10px] text-purple-400 uppercase tracking-wider font-bold">
              Available Slash Commands
            </div>
            {slashSuggestions.map((cmd) => (
              <div
                key={cmd.command}
                onClick={() => handleSlashSelect(cmd.command)}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-purple-950/60 hover:text-purple-200 text-zinc-300 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-purple-400">{cmd.syntax}</span>
                  <span className="text-zinc-400 font-sans text-xs">— {cmd.description}</span>
                </div>
                <CornerDownRight className="w-3 h-3 text-zinc-500" />
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <div className="relative flex-1">
            <textarea
              ref={inputRef}
              id="chat-textarea"
              rows={2}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Converse with Aizen Bot, or type '/' for slash commands..."
              className="w-full bg-zinc-900 border border-zinc-800 focus:border-purple-500/60 rounded-xl px-3.5 py-2.5 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none resize-none transition-colors"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              id="mic-btn"
              onClick={toggleSpeechRecognition}
              className={`p-2.5 rounded-xl border transition-colors ${
                isListening
                  ? 'bg-red-950/80 border-red-500 text-red-400 animate-pulse'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
              }`}
              title={isListening ? 'Stop listening' : 'Voice input (Speech to Text)'}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <button
              type="submit"
              id="send-message-btn"
              disabled={!input.trim() || isLoading}
              className="flex items-center justify-center p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-950/50"
              title="Send message (Enter)"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
