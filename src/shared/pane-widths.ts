export const INBOX_MIN = 220;
export const AI_MIN = 240;
const READER_MIN = 360;
export function clampWidth(value: number, min: number, max: number) {
  return Math.round(Math.max(min, Math.min(value, max)));
}
export function paneWidths(
  width: number,
  collapsed: boolean,
  aiOpen: boolean,
  inboxPreference?: number,
  aiPreference?: number,
) {
  // Outer padding, card borders, and the two 7px separators.
  const space = Math.max(0, width - 30);
  const narrow = width <= 730;
  const overlay = narrow || space < READER_MIN + AI_MIN + (collapsed ? 0 : INBOX_MIN);
  const inline = aiOpen && !overlay;
  const inboxMax = Math.max(INBOX_MIN, Math.min(520, space - READER_MIN - (inline ? AI_MIN : 0)));
  const inbox = clampWidth(inboxPreference ?? width * 0.31, INBOX_MIN, inboxMax);
  const room = space - (collapsed ? 0 : inbox);
  const aiMax = Math.max(AI_MIN, Math.min(480, room - READER_MIN));
  const ai = clampWidth(aiPreference ?? room * 0.32, AI_MIN, aiMax);
  return {
    inbox,
    ai,
    overlay,
    aiMax,
    inboxMax: inline ? Math.min(inboxMax, space - READER_MIN - ai) : inboxMax,
  };
}
