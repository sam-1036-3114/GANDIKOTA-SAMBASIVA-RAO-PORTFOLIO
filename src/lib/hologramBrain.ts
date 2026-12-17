import { portfolioData, type HologramChapter, type HologramPortraitVariant } from '../data/portfolio';

export interface HologramResponse {
  answer: string;
  portraitVariant: HologramPortraitVariant;
  targetSectionId?: string;
}

export function getChapterById(sectionId: string): HologramChapter {
  return (
    portfolioData.hologram.chapters.find((ch) => ch.id === sectionId) ??
    portfolioData.hologram.chapters[0]
  );
}

export function answerVisitorQuery(rawQuery: string): HologramResponse {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) {
    return {
      answer: portfolioData.hologram.greeting,
      portraitVariant: 'hero',
    };
  }

  let bestMatch: (typeof portfolioData.hologram.knowledgeBase)[number] | null = null;
  let bestScore = 0;

  for (const entry of portfolioData.hologram.knowledgeBase) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 5 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch) {
    return {
      answer: bestMatch.answer,
      portraitVariant: bestMatch.portraitVariant,
      targetSectionId: bestMatch.targetSectionId,
    };
  }

  return {
    answer: portfolioData.hologram.fallbackAnswer,
    portraitVariant: 'about',
  };
}
