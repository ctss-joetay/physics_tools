import Link from "next/link";
import { notFound } from "next/navigation";
import QuizPlayer from "@/components/QuizPlayer";
import { QUIZZES } from "@/lib/quizzes";

type Props = { params: Promise<{ quiz: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return QUIZZES.map((q) => ({ quiz: q.slug }));
}

async function find(params: Props["params"]) {
  const { quiz: slug } = await params;
  return QUIZZES.find((q) => q.slug === slug);
}

export async function generateMetadata({ params }: Props) {
  const quiz = await find(params);
  return { title: `${quiz?.title ?? "Quick recall"} · Physics Tools` };
}

export default async function QuizPage({ params }: Props) {
  const quiz = await find(params);
  if (!quiz) notFound();
  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <Link
          href="/quick-recall"
          className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          ← Quizzes
        </Link>
        <h1 className="text-[15px] font-semibold">{quiz.title}</h1>
      </div>
      <QuizPlayer questions={quiz.questions} />
    </div>
  );
}
