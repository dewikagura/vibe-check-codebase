// shrug.ts — the helper that does all the work around here.
// It takes the line, checks it fits the gate (1–199 chars, one line),
// and hands it back unchanged. No questions asked.
export function shrug(line: string): string {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`line is ${line.length} chars, gate wants 1–199`);
  }
  if (line.includes("\n")) {
    throw new Error("one line only — no newlines allowed");
  }
  return line;
}
