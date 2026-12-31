import Link from "next/link";

type Tool = {
  href: string;
  name: string;
  blurb: string;
  status: "ready" | "planned";
  /** Keeps the entry but leaves its card off the home page. Delete to show it. */
  hidden?: boolean;
};

const TOOLS: Tool[] = [
  {
    href: "/quick-recall",
    name: "Quick recall",
    blurb:
      "Multiple-choice quizzes on prefixes, unit conversions and vectors. A wrong answer explains the mistake before you try again.",
    status: "ready",
  },
  {
    href: "/kinematics",
    name: "Kinematics video tracker",
    blurb:
      "Film a moving object, tap it frame by frame, and get displacement–time and velocity–time and acceleration–time graphs.",
    status: "ready",
  },
  {
    href: "/definitions",
    name: "Definition revision",
    blurb:
      "Flashcards for the K323, K326 and K223 syllabuses. Pick your chapters, tap a card to see the definition, and swipe.",
    status: "ready",
  },
  {
    href: "/live",
    name: "Live motion tracker",
    blurb:
      "Point the camera at a yellow or orange ball and watch displacement–time and velocity–time graphs draw themselves. Best for carts, pendulums and rolling balls.",
    status: "ready",
  },
  {
    href: "/kinematics",
    name: "Sound timing gates",
    blurb:
      "Use the microphone as a pair of timing gates — free-fall g, speed of sound, collision timings.",
    status: "planned",
    hidden: true,
  },
  {
    href: "/kinematics",
    name: "Waves & frequency",
    blurb:
      "Live FFT from the microphone — resonance tubes, tuning forks, beats.",
    status: "planned",
    hidden: true,
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">Physics Tools</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Practical instruments that run in the browser on a tablet. No app
          install, no logins, no data leaving the device — every measurement is
          taken and analysed on the iPad itself.
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {TOOLS.filter((tool) => !tool.hidden).map((tool) => {
          const ready = tool.status === "ready";
          const card = (
            <div
              className={`h-full rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4 transition ${
                ready ? "hover:border-[var(--series-1)]" : "opacity-60"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[15px] font-medium">{tool.name}</h2>
                {!ready && (
                  <span className="shrink-0 rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                    Planned
                  </span>
                )}
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {tool.blurb}
              </p>
            </div>
          );

          return ready ? (
            <Link key={tool.name} href={tool.href} className="block">
              {card}
            </Link>
          ) : (
            <div key={tool.name}>{card}</div>
          );
        })}
      </section>
    </div>
  );
}
