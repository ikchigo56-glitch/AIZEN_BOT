import React, { useState } from 'react';
import { BookOpen, Search, Plus, Copy, Check, Volume2, Sparkles, Flame, Shield, Bookmark, Trash2 } from 'lucide-react';
import { LoreCard } from '../types';
import { LORE_VAULT } from '../data/aizenData';
import { speakText } from '../utils/audioUtils';

interface KnowledgeVaultProps {
  onAskAizenAboutLore: (loreTitle: string) => void;
}

export const KnowledgeVault: React.FC<KnowledgeVaultProps> = ({ onAskAizenAboutLore }) => {
  const [cards, setCards] = useState<LoreCard[]>(LORE_VAULT);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New Note Modal / Input
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<LoreCard['category']>('Strategy');
  const [newContent, setNewContent] = useState('');
  const [newSignificance, setNewSignificance] = useState('');

  const filteredCards = cards.filter((card) => {
    const matchesSearch =
      card.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.significance.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (card.kanji && card.kanji.includes(searchTerm));

    const matchesCategory =
      selectedCategory === 'ALL' || card.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newEntry: LoreCard = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      content: newContent.trim(),
      significance: newSignificance.trim() || 'Custom strategic doctrine inscribed in memory.',
    };

    setCards([newEntry, ...cards]);
    setNewTitle('');
    setNewContent('');
    setNewSignificance('');
    setIsAdding(false);
  };

  const handleDeleteCard = (id: string) => {
    setCards(cards.filter((c) => c.id !== id));
  };

  const categories = ['ALL', 'Philosophy', 'Strategy', 'Quote', 'Zanpakutō', 'Hōgyoku'];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Title Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h2 className="font-cinzel text-xl font-bold text-zinc-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-400" />
            Aizen Lore & Mastermind Knowledge Vault
          </h2>
          <p className="text-xs text-zinc-400 font-mono mt-1">
            Archived maxims, Zanpakutō mechanics, philosophical foundations, and tactical directives.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs transition-all shadow-md shadow-purple-950/50"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Inscribe Maxim</span>
        </button>
      </div>

      {/* Adding Form */}
      {isAdding && (
        <form
          onSubmit={handleAddCard}
          className="p-5 rounded-2xl bg-zinc-900 border border-purple-500/40 shadow-xl space-y-4 animate-in fade-in duration-200"
        >
          <h3 className="font-cinzel font-bold text-sm text-purple-300">
            Inscribe New Doctrine into Memory Vault
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-zinc-400 block mb-1">Title / Maxim Name</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Principle of Continuous Transmutation"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-purple-500"
                required
              />
            </div>

            <div>
              <label className="text-xs text-zinc-400 block mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-purple-500"
              >
                <option value="Strategy">Strategy</option>
                <option value="Philosophy">Philosophy</option>
                <option value="Quote">Quote</option>
                <option value="Zanpakutō">Zanpakutō</option>
                <option value="Hōgyoku">Hōgyoku</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-zinc-400 block mb-1">Decree / Content</label>
            <textarea
              rows={2}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="“The mind that perceives the future controls the present.”"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-purple-500"
              required
            />
          </div>

          <div>
            <label className="text-xs text-zinc-400 block mb-1">Tactical Significance & Meaning</label>
            <input
              type="text"
              value={newSignificance}
              onChange={(e) => setNewSignificance(e.target.value)}
              placeholder="Analysis and strategic purpose of this doctrine..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs hover:bg-zinc-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold"
            >
              Seal Doctrine
            </button>
          </div>
        </form>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search doctrines, kanji, quotes, or keywords..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors shrink-0 ${
                selectedCategory === cat
                  ? 'bg-purple-950 text-purple-300 border border-purple-700/60 font-semibold'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Vault Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCards.map((card) => (
          <div
            key={card.id}
            className="p-5 rounded-2xl bg-zinc-900/70 border border-zinc-800/80 hover:border-purple-500/40 hover:bg-zinc-900 transition-all flex flex-col justify-between group shadow-lg"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-purple-950/80 border border-purple-800/50 text-purple-300">
                    {card.category}
                  </span>
                  <h3 className="font-cinzel font-bold text-base text-zinc-100 mt-2">
                    {card.title}
                  </h3>
                  {card.kanji && (
                    <div className="text-xs text-purple-400/80 font-serif tracking-widest mt-0.5">
                      {card.kanji}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleCopy(card.content, card.id)}
                    className="p-1.5 rounded-lg bg-zinc-800/60 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 transition-colors"
                    title="Copy maxim"
                  >
                    {copiedId === card.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    onClick={() => speakText(card.content)}
                    className="p-1.5 rounded-lg bg-zinc-800/60 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 transition-colors"
                    title="Voice recitation"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>

                  {card.id.startsWith('custom-') && (
                    <button
                      onClick={() => handleDeleteCard(card.id)}
                      className="p-1.5 rounded-lg bg-zinc-800/60 hover:bg-red-950 hover:text-red-300 text-zinc-400 transition-colors"
                      title="Delete entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <blockquote className="text-sm text-purple-200 italic my-3 pl-3 border-l-2 border-purple-500/60 leading-relaxed">
                {card.content}
              </blockquote>

              <p className="text-xs text-zinc-400 leading-relaxed font-sans mt-3">
                <span className="font-semibold text-zinc-300">Strategic Doctrine: </span>
                {card.significance}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-xs">
              <button
                onClick={() => onAskAizenAboutLore(card.title)}
                className="flex items-center gap-1.5 text-purple-400 hover:text-purple-300 font-mono text-[11px] transition-colors"
              >
                <Sparkles className="w-3 h-3" />
                <span>Ask Aizen to Elaborate</span>
              </button>

              <span className="text-[10px] font-mono text-zinc-600">ID: {card.id}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
