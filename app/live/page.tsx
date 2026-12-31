import LiveTracker from "@/components/LiveTracker";

export const metadata = {
  title: "Live motion tracker · Physics Tools",
};

export default function LivePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold tracking-tight">
        Live motion tracker
      </h1>
      <LiveTracker />
    </div>
  );
}
