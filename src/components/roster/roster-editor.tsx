"use client";

import { useState, useMemo } from "react";
import { ShiftType } from "@/lib/types";
import { cn } from "@/lib/utils";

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

  const getShiftStyles = (shift: ShiftType) => {
    switch (shift) {
      case 'Morning': return 'bg-foreground text-background font-black';
      case 'Evening': return 'bg-foreground/20 text-foreground font-black';
      case 'Night': return 'bg-foreground/50 text-background font-black';
      default: return 'bg-transparent text-foreground/20';
    }
  };

  return (
    <div className="relative border-2 bg-background overflow-hidden">
      <div className="overflow-x-auto">
        <div 
          className="excel-grid" 
          style={{ '--cols': days + 1 } as any}
        >
          {/* Header Row */}
          <div className="excel-cell bg-foreground text-background font-black sticky left-0 z-30 uppercase tracking-widest text-[10px]">Staff Name</div>
          {Array.from({ length: days }).map((_, i) => (
            <div key={i} className="excel-cell bg-secondary font-black text-center justify-center border-b-2">
              {i + 1}
            </div>
          ))}

          {/* Staff Rows */}
          {data.map((staff, staffIdx) => (
            <div key={staff.staffId} className="contents">
              <div className="excel-cell font-black sticky left-0 z-20 bg-background border-r-2 shadow-xl truncate max-w-[120px] md:max-w-none">
                {staff.staffName}
              </div>
              {staff.shifts.map((shift, dayIdx) => (
                <div 
                  key={`${staffIdx}-${dayIdx}`} 
                  className={cn(
                    "excel-cell text-[9px] uppercase justify-center cursor-pointer select-none transition-all duration-75",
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
      <div className="p-4 border-t-2 bg-secondary/5 flex flex-wrap gap-4 text-[10px] font-black uppercase tracking-widest">
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-foreground"></div> Morning</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-foreground/50"></div> Night</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-foreground/20"></div> Evening</div>
      </div>
    </div>
  );
}