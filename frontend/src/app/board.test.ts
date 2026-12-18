import { describe, expect, it } from "vitest";
import { addCard, deleteCard, initialColumns, moveCard, moveCardWithinColumn, renameColumn } from "./board";

describe("board actions", () => {
  it("starts with five columns and populated sample cards", () => {
    expect(initialColumns).toHaveLength(5);
    expect(initialColumns.every((column) => column.cards.length > 0)).toBe(true);
  });

  it("adds a title and details to the selected column", () => {
    const next = addCard(initialColumns, "backlog", "  Write the brief  ", "  Share it with the team  ", "new-card");
    expect(next[0].cards.at(-1)).toEqual({ id: "new-card", title: "Write the brief", details: "Share it with the team" });
    expect(next[1].cards).toEqual(initialColumns[1].cards);
  });

  it("does not add an untitled card", () => {
    expect(addCard(initialColumns, "backlog", "  ", "Details", "new-card")).toBe(initialColumns);
  });

  it("deletes a card", () => {
    const next = deleteCard(initialColumns, "c1");
    expect(next[0].cards.some((card) => card.id === "c1")).toBe(false);
    expect(next[1].cards).toEqual(initialColumns[1].cards);
  });

  it("renames a column while preserving its cards", () => {
    const next = renameColumn(initialColumns, "backlog", "Ideas");
    expect(next[0].name).toBe("Ideas");
    expect(next[0].cards).toEqual(initialColumns[0].cards);
  });

  it("moves a card between columns", () => {
    const next = moveCard(initialColumns, "c1", "up-next");
    expect(next[0].cards.some((card) => card.id === "c1")).toBe(false);
    expect(next[1].cards.at(-1)).toEqual(initialColumns[0].cards[0]);
    expect(next).toHaveLength(5);
  });

  it("moves a card before another card in the same column", () => {
    const next = moveCard(initialColumns, "c3", "backlog", "c1");
    expect(next[0].cards.map((card) => card.id)).toEqual(["c3", "c1", "c2"]);
  });

  it("moves a card after another card in the same column", () => {
    const next = moveCard(initialColumns, "c1", "backlog", "c2", true);
    expect(next[0].cards.map((card) => card.id)).toEqual(["c2", "c1", "c3"]);
  });

  it("supports moving a card up and down within its column", () => {
    const down = moveCardWithinColumn(initialColumns, "c2", 1);
    expect(down[0].cards.map((card) => card.id)).toEqual(["c1", "c3", "c2"]);
    const up = moveCardWithinColumn(down, "c2", -1);
    expect(up[0].cards.map((card) => card.id)).toEqual(["c1", "c2", "c3"]);
  });
});
