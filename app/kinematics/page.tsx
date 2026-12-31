import VideoTracker from "@/components/VideoTracker";

export const metadata = {
  title: "Kinematics video tracker · Physics Tools",
};

export default function KinematicsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold tracking-tight">
        Kinematics video tracker
      </h1>
      <VideoTracker />
    </div>
  );
}
