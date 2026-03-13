
"use client";

import { useState } from "react";
import { ShiftType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RotateCcw, Save, Grid3X3, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CellData {
  staffId: string;
  staffName: string;
  shifts: ShiftType[]; 
}

interface RosterEditorProps {
  days: number;
  staffList: { id: string; name: string }[];
  initialData?: CellData[];
}

export function RosterEditor({ days, staffList, initialData }: RosterEditorProps) {
  const { toast } = useToast();
  const [data, setData] = useState<CellData[]>(
    initialData || staffList.map(s => ({
      staffId: s.id,
      staffName: s.name,
      shifts: new Array(days).fill('OFF' as ShiftType)
    }))
  );

  const updateCell = (staffIndex: number, dayIndex: number) => {
    const cycle: ShiftType[] = ['OFF', 'Morning', 'Evening', 'Night'];
    const newData = [...data];
    const current = newData[staffIndex].shifts[dayIndex];
    const nextIndex = (cycle.indexOf(current) + 1) % cycle.length;
    newData[staffIndex].shifts[dayIndex] = cycle[nextIndex];
    setData(newData);
  };

  const fillRow = (staffIndex: number, shift: ShiftType) => {
    const newData = [...data];
    newData[staffIndex].shifts = new Array(days).fill(shift);
    setData(newData);
    toast({ title: `ROW UPDATED`, description: `Assigned ${shift} to all days.` });
  };

  const getShiftStyles = (shift: ShiftType) => {
    switch (shift) {
      case 'Morning': return 'bg-foreground text-background font-black border-2 border-foreground ring-inset';
      case 'Evening': return 'bg-foreground/20 text-foreground font-black border-2 border-foreground/10';
      case 'Night': return 'bg-foreground/60 text-background font-black border-2 border-foreground/40';
      default: return 'bg-transparent text-foreground/10 border border-foreground/5 hover:border-foreground/20';
    }
  };

  return (
    <div className="space-y-4">
      {/* Excel Controls */}
      <div className="flex flex-wrap gap-2 mb-2 p-4 border-2 bg-card">
        <Button variant="outline" size="sm" onClick={() => setData(staffList.map(s => ({ staffId: s.id, staffName: s.name, shifts: new Array(days).fill('OFF') })))} className="rounded-none border-2 font-black uppercase text-[10px]">
          <RotateCcw className="h-3 w-3 mr-2" /> Reset Grid
        </Button>
        <div className="h-8 w-px bg-foreground/10 mx-2" />
        <span className="text-[10px] font-black uppercase tracking-widest self-center opacity-40">Quick Fill:</span>
        {['Morning', 'Evening', 'Night', 'OFF'].map(s => (
          <Button 
            key={s} 
            variant="ghost" 
            size="sm" 
            onClick={() => fillRow(0, s as ShiftType)} 
            className="rounded-none border border-foreground/10 hover:bg-foreground hover:text-background font-black uppercase text-[9px]"
          >
            {s} Row 1
          </Button>
        ))}
      </div>

      <div className="relative border-4 bg-background overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="overflow-x-auto">
          <div 
            className="excel-grid min-w-[1000px]" 
            style={{ '--cols': days + 1 } as any}
          >
            {/* Header Row */}
            <div className="excel-cell bg-foreground text-background font-black sticky left-0 z-30 uppercase tracking-widest text-[10px] p-4 flex items-center gap-2">
              <Grid3X3 className="h-3 w-3" /> STAFF_INDEX
            </div>
            {Array.from({ length: days }).map((_, i) => (
              <div key={i} className="excel-cell bg-secondary/30 font-black text-center justify-center border-b-4 border-r-2 text-[10px]">
                D{i + 1}
              </div>
            ))}

            {/* Staff Rows */}
            {data.map((staff, staffIdx) => (
              <div key={staff.staffId} className="contents group">
                <div className="excel-cell font-black sticky left-0 z-20 bg-background border-r-4 border-b-2 shadow-2xl truncate max-w-[150px] p-3 text-[10px] uppercase group-hover:bg-foreground group-hover:text-background transition-colors">
                  {staff.staffName}
                </div>
                {staff.shifts.map((shift, dayIdx) => (
                  <div 
                    key={`${staffIdx}-${dayIdx}`} 
                    className={cn(
                      "excel-cell text-[9px] uppercase justify-center cursor-pointer select-none transition-all duration-75 border-r border-b",
                      getShiftStyles(shift)
                    )}
                    onClick={() => updateCell(staffIdx, dayIdx)}
                  >
                    {shift !== 'OFF' ? shift.substring(0, 1) : '-'}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-2 bg-secondary/5 flex flex-wrap gap-6 text-[10px] font-black uppercase tracking-widest">
        <div className="flex items-center gap-2"><div className="w-4 h-4 bg-foreground border-2"></div> Morning (M)</div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 bg-foreground/60 border-2"></div> Night (N)</div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 bg-foreground/20 border-2"></div> Evening (E)</div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-dashed"></div> Off (-)</div>
        <div className="ml-auto opacity-50">Click cell to cycle shifts / CTRL+S to save</div>
      </div>
    </div>
  );
}
