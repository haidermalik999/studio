
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RosterEditor } from "@/components/roster/roster-editor";
import { ChevronLeft, Save, FileDown, Trash2, Wand2, Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { aiPoweredRosterConflictDetection, RosterConflictDetectionOutput } from "@/ai/flows/ai-powered-roster-conflict-detection-flow";

const STAFF_LIST = [
  { id: "D1", name: "Dr. Ahmed Khan", designation: "Doctor", category: "Doctors" },
  { id: "D2", name: "Dr. Fatima Zahra", designation: "Doctor", category: "Doctors" },
  { id: "N1", name: "Charge Nurse Maryam", designation: "Charge Nurse", category: "Nurses" },
  { id: "N2", name: "Charge Nurse Zainab", designation: "Charge Nurse", category: "Nurses" },
  { id: "S1", name: "Support Ali", designation: "Others", category: "Support" },
];

export default function RosterDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<RosterConflictDetectionOutput | null>(null);

  // Mock data for a specific roster
  const rosterMeta = {
    department: "EMERGENCY",
    month: "October",
    year: "2024",
    status: "Published"
  };

  const handleAiAudit = async () => {
    setIsAuditing(true);
    setAuditResult(null);
    try {
      // Prepare data for AI
      const rosterEntries = Array.from({ length: 31 }, (_, i) => ({
        date: `2024-10-${String(i + 1).padStart(2, '0')}`,
        day: new Date(2024, 9, i + 1).toLocaleDateString('en-US', { weekday: 'long' }),
        assignments: STAFF_LIST.map(s => ({
          employeeName: s.name,
          designation: s.designation,
          shift: 'Morning' as any // In a real app, this would pull from state
        }))
      }));

      const result = await aiPoweredRosterConflictDetection({
        department: rosterMeta.department,
        monthYear: `${rosterMeta.month} ${rosterMeta.year}`,
        allStaff: STAFF_LIST.map(s => ({
          id: s.id,
          employeeName: s.name,
          designation: s.designation,
          category: s.category
        })),
        staffCategoryDefinitions: [
          { name: "Doctors", designations: ["Doctor"] },
          { name: "Nurses", designations: ["Charge Nurse"] }
        ],
        rosterEntries: rosterEntries
      });

      setAuditResult(result);
      if (result.conflicts.length > 0) {
        toast({
          variant: "destructive",
          title: "AI_AUDIT_COMPLETE",
          description: `${result.conflicts.length} potential issues detected.`,
        });
      } else {
        toast({
          title: "AI_AUDIT_PASSED",
          description: "No scheduling conflicts detected by AI.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AUDIT_FAILED",
        description: "AI engine could not process the request.",
      });
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/rosters')} className="rounded-none border-2">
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
            <Button 
              onClick={handleAiAudit} 
              disabled={isAuditing}
              variant="outline" 
              className="flex-1 md:flex-none border-2 border-black font-black uppercase text-xs h-10 px-6 rounded-none bg-accent text-accent-foreground"
            >
              {isAuditing ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Wand2 className="h-4 w-4 mr-2" />}
              AI Audit
            </Button>
            <Button variant="outline" className="flex-1 md:flex-none border-2 font-black uppercase text-xs h-10 px-6 rounded-none">
              <FileDown className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button className="flex-1 md:flex-none font-black uppercase text-xs h-10 px-6 rounded-none">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        {auditResult && auditResult.conflicts.length > 0 && (
          <div className="p-6 border-4 border-destructive bg-destructive/5 space-y-4">
            <h3 className="text-xl font-black uppercase flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-6 w-6" /> AI Conflict Intelligence
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {auditResult.conflicts.map((conflict, idx) => (
                <div key={idx} className="p-4 border-2 border-destructive bg-background">
                  <Badge variant="destructive" className="rounded-none mb-2 text-[8px] font-black uppercase">
                    {conflict.type.replace('_', ' ')}
                  </Badge>
                  <p className="text-xs font-bold leading-tight uppercase">{conflict.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {auditResult && auditResult.conflicts.length === 0 && (
          <div className="p-4 border-4 border-black bg-foreground text-background flex items-center gap-4">
            <CheckCircle2 className="h-8 w-8" />
            <div>
              <p className="font-black uppercase text-lg">AI Validation Passed</p>
              <p className="text-[10px] uppercase font-bold opacity-60">System intelligence confirms zero operational conflicts.</p>
            </div>
          </div>
        )}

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
