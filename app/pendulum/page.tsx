import PendulumTimer from "@/components/PendulumTimer";

export const metadata = {
  title: "Pendulum timer · Physics Tools",
};

export default function PendulumPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight">Pendulum timer</h1>
        <p className="max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
          Tap once per complete swing to measure the period. Repeat at different
          lengths and the graph of T² against length gives a value for g.
        </p>
      </header>
      <PendulumTimer />
    </div>
  );
}
