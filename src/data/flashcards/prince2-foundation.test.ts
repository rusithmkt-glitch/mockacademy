import { describe, expect, it } from "vitest";
import {
  getFlashcardDeckBySlug,
  prince2FoundationFlashcards,
} from "./prince2-foundation";

describe("prince2 foundation flashcard deck", () => {
  it("holds the full 89-card syllabus deck", () => {
    expect(prince2FoundationFlashcards.cards).toHaveLength(89);
    expect(prince2FoundationFlashcards.slug).toBe("prince2-foundation");
  });

  it("gives every card a unique id and non-empty faces", () => {
    const ids = new Set<string>();
    for (const card of prince2FoundationFlashcards.cards) {
      expect(ids.has(card.id)).toBe(false);
      ids.add(card.id);
      expect(card.front.trim().length).toBeGreaterThan(0);
      expect(card.back.trim().length).toBeGreaterThan(0);
    }
  });

  it("resolves the deck by slug and rejects unknown slugs", () => {
    expect(getFlashcardDeckBySlug("prince2-foundation")?.cards).toHaveLength(89);
    expect(getFlashcardDeckBySlug("itil-foundation")).toBeNull();
  });
});
