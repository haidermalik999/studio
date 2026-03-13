import { AppShell } from "@/components/layout/app-shell";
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
      <div className="space-y-8 md:space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header className="border-b pb-8">
          <h1 className="liquid-title">Dashboard</h1>
          <p className="text-muted-foreground mt-4 text-lg md:text-xl lowercase italic">Thq Hospital Sillanwali / Administrative Overview</p>
        </header>

        <div className="grid gap-0 border grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="p-4 md:p-8 border-r border-b last:border-r-0 lg:border-b-0 even:border-r-0 md:even:border-r lg:even:border-r">
              <div className="flex items-center justify-between mb-2 md:mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{stat.label}</span>
                <stat.icon className="h-3 w-3 md:h-4 md:w-4" />
              </div>
              <div className="text-3xl md:text-6xl font-black">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-0 border lg:grid-cols-2">
          <div className="p-6 md:p-8 border-b lg:border-b-0 lg:border-r">
            <h2 className="text-xl md:text-2xl font-black mb-6 md:mb-8 border-b pb-4 flex justify-between items-center">
              Recent Activity
              <Link href="/rosters" className="text-[10px] font-normal hover:underline opacity-50">View All</Link>
            </h2>
            <div className="space-y-4 md:space-y-6">
              {[
                { dept: "EMERGENCY", month: "OCT 2024", status: "Published" },
                { dept: "OPD", month: "OCT 2024", status: "Draft" },
                { dept: "Gynae", month: "OCT 2024", status: "Published" },
              ].map((item, i) => (
                <div key={i} className="group flex items-center justify-between py-2 border-b border-dashed last:border-0 hover:bg-foreground hover:text-background px-2 transition-all cursor-pointer">
                  <div>
                    <p className="font-black text-base md:text-xl">{item.dept}</p>
                    <p className="text-[10px] opacity-40 tracking-widest">{item.month}</p>
                  </div>
                  <div className="flex items-center gap-2 md:gap-4">
                    <span className="text-[8px] md:text-[10px] uppercase font-bold px-2 border">{item.status}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-6 md:p-8 bg-secondary/10">
            <h2 className="text-xl md:text-2xl font-black mb-6 md:mb-8 border-b pb-4">Critical Alerts</h2>
            <div className="space-y-4">
              <div className="p-4 md:p-6 border bg-foreground text-background">
                <p className="font-black text-xs md:text-sm uppercase tracking-tighter">Understaffing</p>
                <p className="text-[10px] md:text-xs mt-2 opacity-80 leading-relaxed">Emergency Night shift for 24th Oct requires additional nursing support.</p>
              </div>
              <div className="p-4 md:p-6 border">
                <p className="font-black text-xs md:text-sm uppercase tracking-tighter">System Sync</p>
                <p className="text-[10px] md:text-xs mt-2 text-muted-foreground leading-relaxed">External database synchronization scheduled for 23:59 GMT+5.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}