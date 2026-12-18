export type Card = { id: string; title: string; details: string };
export type Column = { id: string; name: string; cards: Card[] };

export const initialColumns: Column[] = [
  {
    id: "backlog",
    name: "Backlog",
    cards: [
      { id: "c1", title: "Map the onboarding journey", details: "Identify friction points from sign-up to the first aha moment." },
      { id: "c2", title: "Audit help center content", details: "Review the top 20 support articles and flag anything out of date." },
      { id: "c3", title: "Explore customer interviews", details: "Pull together themes from the latest round of discovery calls." },
    ],
  },
  {
    id: "up-next",
    name: "Up next",
    cards: [
      { id: "c4", title: "Define activation metrics", details: "Agree on the signals that show a team is getting value." },
      { id: "c5", title: "Plan the Q3 kickoff", details: "Draft an agenda that gets product, design, and engineering aligned." },
    ],
  },
  {
    id: "in-progress",
    name: "In progress",
    cards: [
      { id: "c6", title: "Redesign the workspace", details: "Create a calmer, more focused home for each project team." },
      { id: "c7", title: "Build component library", details: "Document reusable patterns for the next product cycle." },
    ],
  },
  {
    id: "in-review",
    name: "In review",
    cards: [
      { id: "c8", title: "Update empty states", details: "Give new teams a clear first step when their board is blank." },
      { id: "c9", title: "Polish mobile navigation", details: "Check tap targets and transitions on smaller screens." },
    ],
  },
  {
    id: "done",
    name: "Done",
    cards: [
      { id: "c10", title: "Ship team invitations", details: "Invite teammates by email and make onboarding seamless." },
      { id: "c11", title: "Set up product analytics", details: "Track the key moments across the core experience." },
    ],
  },
];

export function addCard(columns: Column[], columnId: string, title: string, details: string, id: string): Column[] {
  const cleanTitle = title.trim();
  if (!cleanTitle) return columns;
  return columns.map((column) => column.id === columnId
    ? { ...column, cards: [...column.cards, { id, title: cleanTitle, details: details.trim() }] }
    : column);
}

export function deleteCard(columns: Column[], cardId: string): Column[] {
  return columns.map((column) => ({ ...column, cards: column.cards.filter((card) => card.id !== cardId) }));
}

export function renameColumn(columns: Column[], columnId: string, name: string): Column[] {
  const cleanName = name.trim();
  if (!cleanName) return columns;
  return columns.map((column) => column.id === columnId ? { ...column, name: cleanName } : column);
}

export function moveCard(
  columns: Column[],
  cardId: string,
  targetColumnId: string,
  targetCardId?: string,
  insertAfter = false,
): Column[] {
  const source = columns.find((column) => column.cards.some((card) => card.id === cardId));
  const target = columns.find((column) => column.id === targetColumnId);
  if (!source || !target || targetCardId === cardId) return columns;
  const card = source.cards.find((item) => item.id === cardId);
  if (!card) return columns;

  const sourceCards = source.cards.filter((item) => item.id !== cardId);
  const targetCards = source.id === target.id ? sourceCards : [...target.cards];
  const targetIndex = targetCardId ? targetCards.findIndex((item) => item.id === targetCardId) : -1;
  const insertIndex = targetIndex < 0 ? targetCards.length : targetIndex + Number(insertAfter);
  targetCards.splice(insertIndex, 0, card);

  if (source.id === target.id) {
    if (source.cards.every((item, index) => item.id === targetCards[index]?.id)) return columns;
    return columns.map((column) => column.id === source.id ? { ...column, cards: targetCards } : column);
  }

  return columns.map((column) => {
    if (column.id === source.id) return { ...column, cards: sourceCards };
    if (column.id === target.id) return { ...column, cards: targetCards };
    return column;
  });
}

export function moveCardWithinColumn(columns: Column[], cardId: string, direction: -1 | 1): Column[] {
  const column = columns.find((item) => item.cards.some((card) => card.id === cardId));
  if (!column) return columns;
  const index = column.cards.findIndex((card) => card.id === cardId);
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= column.cards.length) return columns;
  const cards = [...column.cards];
  [cards[index], cards[nextIndex]] = [cards[nextIndex], cards[index]];
  return columns.map((item) => item.id === column.id ? { ...item, cards } : item);
}
