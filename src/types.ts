export type PersonaId = 'mastermind' | 'captain' | 'tactician' | 'architect' | 'hollow' | 'custom';

export interface PersonaConfig {
  id: PersonaId;
  name: string;
  subtitle: string;
  description: string;
  avatarIcon: string;
  colorScheme: {
    primary: string;
    border: string;
    badge: string;
    bgGlow: string;
  };
  defaultSystemPrompt: string;
  pressureLevel: number; // 0 to 100
  quotes: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot' | 'system';
  content: string;
  timestamp: string;
  persona?: PersonaId;
  isCommandOutput?: boolean;
  commandType?: string;
  audioSpoken?: boolean;
}

export interface BotCommand {
  command: string;
  syntax: string;
  description: string;
  category: 'Strategic' | 'Illusion' | 'System' | 'Persona' | 'Utility';
  example: string;
}

export interface BotTelemetry {
  startTime: number;
  uptimeSeconds: number;
  uptimeFormatted: string;
  commandsProcessed: number;
  messagesHandled: number;
  activePersona: string;
  spiritualPressure: string;
  serverStatus: string;
  hasGeminiKey: boolean;
  model: string;
  memoryUsageMB: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'EXEC' | 'AURA' | 'ERROR';
  message: string;
}

export interface LoreCard {
  id: string;
  title: string;
  category: 'Quote' | 'Philosophy' | 'Strategy' | 'Hōgyoku' | 'Zanpakutō';
  kanji?: string;
  content: string;
  significance: string;
}
