import katex from "katex";
import "katex/dist/katex.min.css";
import { splitMath } from "@/lib/quizzes/math";

/** Text with LaTeX in it: $…$ in the line, $$…$$ on a line of its own. */
export default function MathText({ children }: { children: string }) {
  return splitMath(children).map((part, i) =>
    part.kind === "text" ? (
      <span key={i}>{part.value}</span>
    ) : (
      <span
        key={i}
        // Our own question text, typeset by KaTeX, never anything typed in.
        dangerouslySetInnerHTML={{
          __html: katex.renderToString(part.value, {
            displayMode: part.kind === "block",
            throwOnError: false,
          }),
        }}
      />
    ),
  );
}
