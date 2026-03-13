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
      <div className="space-y-8 md:space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="liquid-title">Dashboard</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">Thq Hospital Sillanwali / Administrative Overview</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button onClick={handleImport} variant="outline" className="flex-1 md:flex-none rounded-none border-2 font-black uppercase text-[10px] h-10">
              <FileUp className="h-4 w-4 mr-2" /> Import
            </Button>
            <Button variant="outline" className="flex-1 md:flex-none rounded-none border-2 font-black uppercase text-[10px] h-10">
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
          </div>
        </header>

        <div className="grid gap-0 border grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="p-6 md:p-8 border-b sm:border-r last:border-r-0 lg:border-b-0 even:sm:border-r-0 lg:even:sm:border-r transition-colors hover:bg-secondary/50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40">{stat.label}</span>
                <stat.icon className="h-4 w-4 opacity-40" />
              </div>
              <div className="text-5xl md:text-7xl font-black">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-0 border lg:grid-cols-2">
          <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r">
            <h2 className="text-xl md:text-3xl font-black mb-8 border-b pb-6 flex justify-between items-center">
              Recent Activity
              <Link href="/rosters" className="text-[10px] font-normal hover:underline opacity-50 tracking-[0.2em] uppercase">Archive</Link>
            </h2>
            <div className="space-y-4">
              {[
                { dept: "EMERGENCY", month: "OCT 2024", status: "Published", color: "bg-emerald-500" },
                { dept: "OPD", month: "OCT 2024", status: "Draft", color: "bg-orange-500" },
                { dept: "Gynae", month: "OCT 2024", status: "Published", color: "bg-emerald-500" },
              ].map((item, i) => (
                <div key={i} className="group flex items-center justify-between py-4 border-b border-foreground/5 last:border-0 hover:bg-foreground hover:text-background px-4 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`h-2 w-2 rounded-full ${item.color}`} />
                    <div>
                      <p className="font-black text-xl md:text-2xl">{item.dept}</p>
                      <p className="text-[10px] opacity-40 tracking-widest uppercase">{item.month}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] uppercase font-bold px-2 border">{item.status}</span>
                    <ArrowUpRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-6 md:p-10 bg-secondary/5">
            <h2 className="text-xl md:text-3xl font-black mb-8 border-b pb-6">Critical Alerts</h2>
            <div className="space-y-6">
              <div className="p-6 border-2 bg-foreground text-background">
                <p className="font-black text-xs md:text-sm uppercase tracking-tighter">Understaffing Warning</p>
                <p className="text-xs md:text-sm mt-3 opacity-80 leading-relaxed font-medium">Emergency Night shift for 24th Oct requires additional nursing support. System suggests drafting internal rotation.</p>
              </div>
              <div className="p-6 border-2 border-dashed">
                <p className="font-black text-xs md:text-sm uppercase tracking-tighter">System Synchronization</p>
                <p className="text-xs md:text-sm mt-3 text-muted-foreground leading-relaxed">External HR database synchronization scheduled for 23:59 GMT+5. Roster edits will be locked during window.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}