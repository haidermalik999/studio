import { AppShell } from "@/components/layout/app-shell";

export default function ShiftsPage() {
  return (
    <AppShell>
      <div className="space-y-12">
        <header className="border-b pb-8">
          <h1 className="text-6xl md:text-8xl font-black leading-none">Shifts</h1>
          <p className="text-muted-foreground mt-4 text-xl lowercase italic">Active Assignments / Current Rotation</p>
        </header>
        <div className="border p-12 text-center">
          <p className="text-xs uppercase tracking-widest font-bold opacity-40">System ready. No assignments pending.</p>
        </div>
      </div>
    </AppShell>
  );
}