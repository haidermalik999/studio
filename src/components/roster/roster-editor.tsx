
"use client";

import { useState } from "react";
import { ShiftType } from "@/lib/types";

interface CellData {
  staffId: string;
  staffName: string;
  shifts: ShiftType[]; // Index is day of month - 1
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

  const getShiftColor = (shift: ShiftType) => {
    switch (shift) {
      case 'Morning': return 'bg-blue-100 text-blue-700 font-bold';
      case 'Evening': return 'bg-orange-100 text-orange-700 font-bold';
      case 'Night': return 'bg-indigo-100 text-indigo-700 font-bold';
      default: return 'bg-white text-muted-foreground';
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-border shadow-inner bg-white">
      <div 
        className="excel-grid min-w-max" 
        style={{ '--cols': days + 1 } as any}
      >
        {/* Header Row */}
        <div className="excel-cell bg-secondary font-bold sticky left-0 z-20">Staff Name</div>
        {Array.from({ length: days }).map((_, i) => (
          <div key={i} className="excel-cell bg-secondary font-bold text-center justify-center">
            {i + 1}
          </div>
        ))}

        {/* Staff Rows */}
        {data.map((staff, staffIdx) => (
          <>
            <div key={staff.staffId} className="excel-cell font-semibold sticky left-0 z-20 bg-white shadow-[2px_0_5px_rgba(0,0,0,0.05)]">
              {staff.staffName}
            </div>
            {staff.shifts.map((shift, dayIdx) => (
              <div 
                key={`${staffIdx}-${dayIdx}`} 
                className={`excel-cell text-xs justify-center cursor-pointer select-none transition-colors ${getShiftColor(shift)}`}
                onClick={() => updateCell(staffIdx, dayIdx)}
              >
                {shift}
              </div>
            ))}
          </>
        ))}
      </div>
    </div>
  );
}
