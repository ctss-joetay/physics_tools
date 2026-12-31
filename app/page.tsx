import Link from "next/link";
import SiteQrCode from "@/components/SiteQrCode";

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
      "Quizzes on prefixes, unit conversions and vectors.",
  },
  {
    href: "/kinematics",
    name: "Kinematics video tracker",
    blurb:
      "Film a moving object. Tap it in each frame to get motion graphs.",
  },
  {
    href: "/definitions",
    name: "Definition revision",
    blurb:
      "Flashcards for K323, K326 and K223.",
  },
  {
    href: "/live",
    name: "Live motion tracker",
    blurb:
      "Track a bright ball with the camera and see live motion graphs.",
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">Physics Tools</h1>
        <SiteQrCode />
      </div>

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
