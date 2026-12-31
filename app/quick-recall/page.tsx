import Link from "next/link";
import { QUIZZES } from "@/lib/quizzes";

export const metadata = {
  title: "Quick recall · Physics Tools",
};

export default function QuickRecallPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight">Quick recall</h1>
        <p className="text-[14px] text-[var(--text-secondary)]">
          Choose a quiz.
        </p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {QUIZZES.map((quiz) => (
          <Link
            key={quiz.slug}
            href={`/quick-recall/${quiz.slug}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-5 transition hover:border-[var(--series-1)]"
          >
            <h2 className="text-lg font-semibold">{quiz.title}</h2>
            <p className="mt-1 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {quiz.blurb}
            </p>
            <p className="mt-3 text-[13px] text-[var(--text-muted)]">
              {quiz.questions.length} questions
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
