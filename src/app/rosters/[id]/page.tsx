"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RosterEditor } from "@/components/roster/roster-editor";
import { ChevronLeft, Save, FileDown, Trash2 } from "lucide-react";
import { useRouter, useParams } from "next/navigation";

const STAFF_LIST = [
  { id: "D1", name: "Dr. Ahmed Khan", designation: "Doctor" },
  { id: "D2", name: "Dr. Fatima Zahra", designation: "Doctor" },
  { id: "N1", name: "Charge Nurse Maryam", designation: "Charge Nurse" },
  { id: "N2", name: "Charge Nurse Zainab", designation: "Charge Nurse" },
  { id: "S1", name: "Support Ali", designation: "Others" },
];

export default function RosterDetailsPage() {
  const router = useRouter();
  const params = useParams();

  // Mock data for a specific roster
  const rosterMeta = {
    department: "EMERGENCY",
    month: "October",
    year: "2024",
    status: "Published"
  };

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/rosters')} className="rounded-full border">
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl md:text-5xl font-black leading-none">{rosterMeta.department}</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge className="bg-foreground text-background text-[10px] font-bold uppercase rounded-none">
                  {rosterMeta.status}
                </Badge>
                <span className="text-xs font-bold text-muted-foreground uppercase">{rosterMeta.month} {rosterMeta.year}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" className="flex-1 md:flex-none border-2 font-black uppercase text-xs h-10 px-6 rounded-none">
              <FileDown className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button className="flex-1 md:flex-none font-black uppercase text-xs h-10 px-6 rounded-none">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
            <Button variant="ghost" className="h-10 w-10 p-0 text-destructive border-2 border-transparent hover:border-destructive rounded-none">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="bg-secondary/20 p-2 md:p-6 border-2 border-dashed border-foreground/10">
          <RosterEditor 
            days={31} 
            staffList={STAFF_LIST}
          />
        </div>
      </div>
    </AppShell>
  );
}