import { describe, expect, it } from "vitest";
import { ITIL_FOUNDATION_SIMULATOR_ID, examConfigs } from "./config";
import { examQuestionBank } from "./questions";
import { itilFoundationSimulatorQuestions } from "./itil-foundation-simulator-pool";
import { selectExamQuestions } from "@/lib/exam/selection";

describe("ITIL 5 Foundation simulator", () => {
  const config = examConfigs[ITIL_FOUNDATION_SIMULATOR_ID];

  it("mirrors the real paper: 40 questions, 60 minutes, pass with 26", () => {
    expect(config.questionCount).toBe(40);
    expect(config.durationMinutes).toBe(60);
    expect(config.passMark).toBe(26);
    expect(config.totalMarks).toBe(40);
    expect(config.selection.mode).toBe("random");
  });

  it("has a pool large enough for fresh papers, with ids unique across the bank", () => {
    expect(itilFoundationSimulatorQuestions.length).toBeGreaterThanOrEqual(100);
    const ids = examQuestionBank.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every item four options and one valid answer", () => {
    for (const question of itilFoundationSimulatorQuestions) {
      expect(question.options).toHaveLength(4);
      expect(question.options.map((option) => option.id)).toContain(
        question.correctOptionId,
      );
      expect(new Set(question.options.map((option) => option.label)).size).toBe(4);
    }
  });

  it("draws a 40-question paper from the pool", () => {
    const selected = selectExamQuestions(config);
    expect(selected).toHaveLength(40);
    expect(new Set(selected.map((question) => question.id)).size).toBe(40);
  });
});
