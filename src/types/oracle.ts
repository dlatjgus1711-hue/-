import type { ReactNode } from 'react';

export type DeckMode = 'all' | 'food' | 'life';
export type CardCategory = 'food' | 'life';

export interface OracleCard {
  id: string;
  category: CardCategory;
  badgeLabel: 'FOOD ORACLE' | 'LIFE ORACLE';
  numeral: string;
  enName: string;
  koName: string;
  keywords: string;
  accentClass: string;
  renderArtwork: () => ReactNode;
}

export interface ImageAttachment {
  base64Data: string;
  mimeType: string;
  previewUrl: string;
  fileName: string;
}

export interface OracleReadingResult {
  source?: 'gemini' | 'deck';
  detectedDomain?: DeckMode;
  verdictBadge: string;
  oracleStory: string;
  actionAndPairingTip: string;
}
