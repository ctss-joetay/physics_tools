import Link from "next/link";

type Tool = {
  href: string;
  name: string;
  blurb: string;
};

const TOOLS: Tool[] = [
  {
    href: "/quick-recall",
    name: "Quick recall",
    blurb:
      "Multiple-choice quizzes on prefixes, unit conversions and vectors. A wrong answer explains the mistake before you try again.",
  },
  {
    href: "/kinematics",
    name: "Kinematics video tracker",
    blurb:
      "Film a moving object, tap it frame by frame, and get displacement–time and velocity–time and acceleration–time graphs.",
  },
  {
    href: "/definitions",
    name: "Definition revision",
    blurb:
      "Flashcards for the K323, K326 and K223 syllabuses. Pick your chapters, tap a card to see the definition, and swipe.",
  },
  {
    href: "/live",
    name: "Live motion tracker",
    blurb:
      "Point the camera at a yellow or orange ball and watch displacement–time and velocity–time graphs draw themselves. Best for carts, pendulums and rolling balls.",
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold tracking-tight">Physics Tools</h1>

      <section className="grid gap-3 sm:grid-cols-2">
        {TOOLS.map((tool) => (
          <Link key={tool.name} href={tool.href} className="block">
            <div className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4 transition hover:border-[var(--series-1)]">
              <h2 className="text-[15px] font-medium">{tool.name}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {tool.blurb}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
