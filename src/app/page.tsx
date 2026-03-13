import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, ClipboardCheck, TrendingUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const stats = [
    { label: "Total Staff", value: "124", icon: Users },
    { label: "Active Rosters", value: "8", icon: Calendar },
    { label: "Vacant Positions", value: "15", icon: TrendingUp },
    { label: "Staff Present", value: "42", icon: ClipboardCheck },
  ];

  return (
    <AppShell>
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <header className="border-b pb-8">
          <h1 className="text-6xl md:text-8xl font-black leading-none">Dashboard</h1>
          <p className="text-muted-foreground mt-4 text-xl lowercase italic">Thq Hospital Sillanwali / Administrative Overview</p>
        </header>

        <div className="grid gap-0 border md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="p-8 border-r border-b last:border-r-0 lg:border-b-0">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest">{stat.label}</span>
                <stat.icon className="h-4 w-4" />
              </div>
              <div className="text-5xl font-black">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-0 border lg:grid-cols-2">
          <div className="p-8 border-b lg:border-b-0 lg:border-r">
            <h2 className="text-2xl font-black mb-8 border-b pb-4 flex justify-between items-center">
              Recent Activity
              <Link href="/rosters" className="text-xs font-normal hover:underline">View All</Link>
            </h2>
            <div className="space-y-6">
              {[
                { dept: "EMERGENCY", month: "OCT 2024", status: "Published" },
                { dept: "OPD", month: "OCT 2024", status: "Draft" },
                { dept: "Gynae", month: "OCT 2024", status: "Published" },
              ].map((item, i) => (
                <div key={i} className="group flex items-center justify-between py-2 border-b border-dashed last:border-0 hover:bg-foreground hover:text-background px-2 transition-colors cursor-pointer">
                  <div>
                    <p className="font-black text-lg">{item.dept}</p>
                    <p className="text-xs opacity-60 tracking-widest">{item.month}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] uppercase font-bold px-2 border">{item.status}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-8">
            <h2 className="text-2xl font-black mb-8 border-b pb-4">Critical Alerts</h2>
            <div className="space-y-4">
              <div className="p-6 border bg-foreground text-background">
                <p className="font-black text-sm uppercase tracking-tighter">Understaffing</p>
                <p className="text-xs mt-2 opacity-80 leading-relaxed">Emergency Night shift for 24th Oct requires additional nursing support. Two positions remain unassigned.</p>
              </div>
              <div className="p-6 border">
                <p className="font-black text-sm uppercase tracking-tighter">System Sync</p>
                <p className="text-xs mt-2 text-muted-foreground leading-relaxed">External database synchronization scheduled for 23:59 GMT+5. Roster edits will be locked during this period.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}