
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Clock, Plus, FileUp, Settings2, ShieldAlert, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const INITIAL_SHIFTS = [
  { id: "1", name: "Morning", timing: "08:00 - 14:00", duration: "6h", type: "REGULAR" },
  { id: "2", name: "Evening", timing: "14:00 - 20:00", duration: "6h", type: "REGULAR" },
  { id: "3", name: "Night", timing: "20:00 - 08:00", duration: "12h", type: "CRITICAL" },
];

export default function ShiftsPage() {
  const [shifts, setShifts] = useState(INITIAL_SHIFTS);
  const { toast } = useToast();

  const handleImport = () => {
    toast({
      title: "SHIFT_CONFIG_SYNC",
      description: "Synchronizing rotation rules from central server.",
    });
  };

  const deleteShift = (id: string) => {
    setShifts(shifts.filter(s => s.id !== id));
    toast({ title: "SHIFT_DELETED", variant: "destructive" });
  };

  return (
    <AppShell>
      <div className="space-y-8 md:space-y-16 animate-in fade-in duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Shifts</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">Active Assignments / Rotation Rules</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleImport} className="rounded-none border-2 font-black uppercase text-[10px] h-10 px-6">
              <FileUp className="h-3 w-3 mr-2" /> Sync
            </Button>
            <Button className="rounded-none font-black uppercase text-[10px] h-10 px-6">
              <Plus className="h-4 w-4 mr-2" /> Create Shift
            </Button>
          </div>
        </header>

        <div className="grid gap-0 border-2 lg:grid-cols-2">
          {/* Shift List */}
          <div className="p-6 md:p-12 border-b-2 lg:border-b-0 lg:border-r-2 space-y-8">
            <h2 className="text-2xl md:text-4xl font-black uppercase flex items-center gap-3">
              <Clock className="h-6 w-6" /> Configuration
            </h2>
            <div className="space-y-4">
              {shifts.map((shift) => (
                <div key={shift.id} className="p-6 border-2 flex items-center justify-between hover:bg-secondary/20 transition-all group">
                  <div className="flex items-center gap-6">
                    <div className="h-12 w-12 border-2 flex items-center justify-center font-black text-xl italic group-hover:bg-foreground group-hover:text-background transition-colors">
                      {shift.name.substring(0, 1)}
                    </div>
                    <div>
                      <p className="font-black text-xl md:text-2xl uppercase leading-none">{shift.name}</p>
                      <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mt-2">{shift.timing} / {shift.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge className={`rounded-none border-2 text-[8px] font-black uppercase ${shift.type === 'CRITICAL' ? 'bg-destructive text-destructive-foreground border-destructive' : ''}`}>
                      {shift.type}
                    </Badge>
                    <button onClick={() => deleteShift(shift.id)} className="opacity-0 group-hover:opacity-40 hover:opacity-100 transition-opacity">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Setup / Rules */}
          <div className="p-6 md:p-12 bg-secondary/5 space-y-8">
            <h2 className="text-2xl md:text-4xl font-black uppercase flex items-center gap-3">
              <Settings2 className="h-6 w-6" /> Global Setup
            </h2>
            <form className="space-y-6 max-w-md">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest">Rotation Cycle (Days)</Label>
                <Input type="number" defaultValue="30" className="rounded-none border-2 font-bold h-12" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest">Default Break Duration</Label>
                <Input placeholder="E.G. 1 HOUR" className="rounded-none border-2 font-bold h-12" />
              </div>
              <div className="p-6 border-2 border-dashed border-foreground/20 space-y-4">
                <div className="flex items-center gap-2 text-destructive">
                  <ShieldAlert className="h-4 w-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Conflict Detection</span>
                </div>
                <p className="text-[10px] font-medium leading-relaxed opacity-60">
                  SYSTEM WILL AUTOMATICALLY FLAG CONSECUTIVE NIGHT/MORNING SHIFTS. ALL ROTATIONS MUST ADHERE TO LABOUR LAWS 2024.
                </p>
              </div>
              <Button className="w-full h-14 rounded-none font-black uppercase text-xs" onClick={(e) => { e.preventDefault(); toast({ title: "RULES_SYNCHRONIZED" }); }}>
                Apply System Rules
              </Button>
            </form>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
