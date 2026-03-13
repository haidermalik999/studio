"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Users, Calendar, ClipboardCheck, TrendingUp, ArrowUpRight, FileUp, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();
  
  const stats = [
    { label: "Total Staff", value: "124", icon: Users },
    { label: "Active Rosters", value: "8", icon: Calendar },
    { label: "Vacant Positions", value: "15", icon: TrendingUp },
    { label: "Staff Present", value: "42", icon: ClipboardCheck },
  ];

  const handleImport = () => {
    toast({
      title: "Data Importer",
      description: "Opening file picker for bulk system import...",
    });
  };

  return (
    <AppShell>
      <div className="space-y-8 md:space-y-24">
        <header className="border-b-2 md:border-b-4 pb-6 md:pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
          <div className="flex-1">
            <h1 className="liquid-title leading-tight">Dashboard</h1>
            <p className="text-muted-foreground mt-2 md:mt-4 text-xs md:text-xl lowercase italic font-medium">Thq Hospital Sillanwali / Administrative Overview</p>
          </div>
          <div className="flex gap-2 md:gap-4 w-full md:w-auto">
            <Button onClick={handleImport} variant="outline" className="flex-1 md:flex-none rounded-none border-2 font-black uppercase text-[10px] md:text-xs h-10 md:h-14 px-4 md:px-8 hover:bg-foreground hover:text-background transition-colors">
              <FileUp className="h-3 w-3 md:h-4 md:w-4 mr-2 md:mr-3" /> Import
            </Button>
            <Button variant="outline" className="flex-1 md:flex-none rounded-none border-2 font-black uppercase text-[10px] md:text-xs h-10 md:h-14 px-4 md:px-8 hover:bg-foreground hover:text-background transition-colors">
              <Download className="h-3 w-3 md:h-4 md:w-4 mr-2 md:mr-3" /> Export
            </Button>
          </div>
        </header>

        <div className="grid gap-0 border-2 md:border-4 grid-cols-2 lg:grid-cols-4 bg-foreground">
          {stats.map((stat) => (
            <div key={stat.label} className="p-4 md:p-12 border-b-2 border-r-2 last:border-r-0 lg:border-b-0 even:border-r-0 lg:even:border-r bg-background transition-all hover:bg-secondary/50">
              <div className="flex items-center justify-between mb-4 md:mb-8">
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-40">{stat.label}</span>
                <stat.icon className="h-3 w-3 md:h-5 md:w-5 opacity-40" />
              </div>
              <div className="text-3xl md:text-8xl font-black tabular-nums leading-none">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-0 border-2 md:border-4 lg:grid-cols-2">
          <div className="p-4 md:p-16 border-b-2 md:border-b-4 lg:border-b-0 lg:border-r-4">
            <h2 className="text-xl md:text-5xl font-black mb-6 md:mb-12 border-b-2 pb-4 md:pb-8 flex justify-between items-center">
              Activity
              <Link href="/rosters" className="text-[8px] md:text-[10px] font-black hover:underline opacity-50 tracking-[0.2em] md:tracking-[0.3em] uppercase">View All</Link>
            </h2>
            <div className="space-y-1 md:space-y-2">
              {[
                { dept: "EMERGENCY", month: "OCT 2024", status: "Published", color: "bg-foreground" },
                { dept: "OPD", month: "OCT 2024", status: "Draft", color: "bg-muted" },
                { dept: "Gynae", month: "OCT 2024", status: "Published", color: "bg-foreground" },
              ].map((item, i) => (
                <div key={i} className="group flex items-center justify-between py-3 md:py-6 border-b-2 border-foreground/5 last:border-0 hover:bg-foreground hover:text-background px-3 md:px-6 transition-all cursor-pointer">
                  <div className="flex items-center gap-3 md:gap-6">
                    <div className={`h-2 w-2 md:h-3 md:w-3 ${item.color}`} />
                    <div>
                      <p className="font-black text-lg md:text-4xl leading-none">{item.dept}</p>
                      <p className="text-[8px] md:text-[10px] opacity-40 tracking-widest uppercase mt-1 md:mt-2 font-bold">{item.month}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-6">
                    <span className="text-[8px] md:text-[10px] uppercase font-black px-2 py-0.5 md:px-3 md:py-1 border-2">{item.status}</span>
                    <ArrowUpRight className="h-4 w-4 md:h-6 md:w-6 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 md:p-16 bg-secondary/5">
            <h2 className="text-xl md:text-5xl font-black mb-6 md:mb-12 border-b-2 pb-4 md:pb-8">Alerts</h2>
            <div className="space-y-4 md:space-y-8">
              <div className="p-4 md:p-8 border-2 md:border-4 bg-foreground text-background">
                <p className="font-black text-xs md:text-lg uppercase tracking-tight">Understaffing Warning</p>
                <p className="text-[10px] md:text-base mt-2 md:mt-4 opacity-80 leading-relaxed font-medium">Emergency Night shift for 24th Oct requires additional nursing support. System suggests rotation.</p>
              </div>
              <div className="p-4 md:p-8 border-2 md:border-4 border-dashed border-foreground/20">
                <p className="font-black text-xs md:text-lg uppercase tracking-tight">Sync Schedule</p>
                <p className="text-[10px] md:text-base mt-2 md:mt-4 text-muted-foreground leading-relaxed font-medium">HR database synchronization scheduled for 23:59 GMT+5. Roster edits locked.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}