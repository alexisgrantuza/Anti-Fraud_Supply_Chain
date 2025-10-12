import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuthStore } from "../store/authStore";

// Main Dashboard Component
function Dashboard() {
  const { user, isLoading } = useAuthStore();

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <section className="relative h-[280px] w-full">
        <div className="relative h-full w-full bg-gradient-to-b from-black/20 via-black/40 to-black flex items-end">
          <div className="container mx-auto px-6 pb-6">
            <h1 className="text-4xl font-light">
              <span className="text-white">Your </span>
              <span className="text-orange-400">Dashboard</span>
            </h1>
            <p className="text-zinc-300 mt-2">
              Welcome back,{" "}
              <span className="text-orange-400 font-mono">
                {user?.walletAddress}
              </span>
            </p>
          </div>
        </div>
      </section>

      <div className="relative container mx-auto px-6 py-8">
        <Card className="bg-zinc-900/80 backdrop-blur-xl border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white">Overview</CardTitle>
            <CardDescription className="text-zinc-400">
              This is where your key supply chain metrics will appear.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;
