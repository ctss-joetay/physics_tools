export type Part = { kind: "text" | "inline" | "block"; value: string };

/** Splits text holding $…$ and $$…$$ into plain and LaTeX parts. */
export function splitMath(text: string): Part[] {
  return text
    .split(/(\$\$[^$]+\$\$|\$[^$]+\$)/)
    .filter((s) => s.trim() !== "")
    .map((s): Part => {
      if (s.startsWith("$$")) return { kind: "block", value: s.slice(2, -2) };
      if (s.startsWith("$")) return { kind: "inline", value: s.slice(1, -1) };
      return { kind: "text", value: s };
    });
}
