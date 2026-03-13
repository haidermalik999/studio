
"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RosterEditor } from "@/components/roster/roster-editor";
import { Sparkles, Save, ChevronLeft, Loader2, Wand2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { generateRosterDraft } from "@/ai/flows/ai-powered-roster-drafting-flow";

const STAFF_LIST = [
  { id: "D1", name: "Dr. Ahmed Khan", designation: "Doctor" },
  { id: "D2", name: "Dr. Fatima Zahra", designation: "Doctor" },
  { id: "N1", name: "Charge Nurse Maryam", designation: "Charge Nurse" },
  { id: "N2", name: "Charge Nurse Zainab", designation: "Charge Nurse" },
  { id: "S1", name: "Support Ali", designation: "Others" },
];

export default function CreateRosterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [step, setStep] = useState(1);
  const [rosterData, setRosterData] = useState<any>(null);
  const [aiNotes, setAiNotes] = useState<string>("");

  const [formData, setFormData] = useState({
    department: 'EMERGENCY',
    month: '10',
    year: '2024'
  });

  useEffect(() => {
    if (searchParams.get('ai') === 'true') {
      // Auto-trigger AI if requested
    }
  }, [searchParams]);

  const handleAiDraft = async () => {
    setIsGenerating(true);
    setAiNotes("");
    try {
      const staffAvailability = STAFF_LIST.map(s => ({
        id: s.id,
        name: s.name,
        designation: s.designation,
        availableDays: Array.from({length: 31}, (_, i) => i + 1),
        preferredShifts: ['Morning', 'Evening', 'Night'] as any
      }));

      const result = await generateRosterDraft({
        department: formData.department,
        month: parseInt(formData.month),
        year: parseInt(formData.year),
        staffAvailability: staffAvailability,
        shiftRequirements: {
          'Morning': { 'Doctor': 1, 'Charge Nurse': 2 },
          'Evening': { 'Doctor': 1, 'Charge Nurse': 1 },
          'Night': { 'Doctor': 1, 'Charge Nurse': 1 },
        }
      });

      // Transform AI response (day-centric) to Editor format (staff-centric)
      const transformed = STAFF_LIST.map(staff => {
        return {
          staffId: staff.id,
          staffName: staff.name,
          shifts: result.monthlyRoster.map(day => {
            const assignment = day.assignments.find((a: any) => a.staffId === staff.id);
            return assignment ? assignment.shift : 'OFF';
          })
        };
      });

      setRosterData(transformed);
      setAiNotes(result.notes || "");
      setStep(2);
      toast({
        title: "DRAFT_SYNTHESIZED",
        description: "AI engine has optimized the shift distribution.",
      });
    } catch (error) {
      toast({
        title: "SYNTHESIS_FAILED",
        description: "Could not generate AI draft. Terminal failure.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-300">
        <header className="border-b-4 pb-8 flex items-center gap-6">
          <Button variant="outline" size="icon" onClick={() => router.back()} className="rounded-none border-4 h-14 w-14">
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1 className="text-6xl font-black uppercase tracking-tighter leading-none">New Roster</h1>
            <p className="text-muted-foreground mt-2 text-xl italic font-medium lowercase">Shift Synthesis / Terminal Access</p>
          </div>
        </header>

        {step === 1 ? (
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div className="space-y-8 p-8 border-4 bg-card shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-3xl font-black uppercase border-b-2 pb-4">Configuration</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em]">Department</Label>
                  <Select value={formData.department} onValueChange={(v) => setFormData({...formData, department: v})}>
                    <SelectTrigger className="h-14 rounded-none border-2 font-black">
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-2">
                      <SelectItem value="EMERGENCY">EMERGENCY</SelectItem>
                      <SelectItem value="OPD">OPD</SelectItem>
                      <SelectItem value="Gynae">Gynae</SelectItem>
                      <SelectItem value="Indoor">Indoor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em]">Month</Label>
                    <Select value={formData.month} onValueChange={(v) => setFormData({...formData, month: v})}>
                      <SelectTrigger className="h-14 rounded-none border-2 font-black">
                        <SelectValue placeholder="Month" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-2">
                        {['01','02','03','04','05','06','07','08','09','10','11','12'].map(m => (
                          <SelectItem key={m} value={m}>{new Date(2024, parseInt(m)-1).toLocaleString('default', { month: 'long' })}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em]">Year</Label>
                    <Input 
                      type="number" 
                      value={formData.year} 
                      onChange={(e) => setFormData({...formData, year: e.target.value})}
                      className="h-14 rounded-none border-2 font-black"
                    />
                  </div>
                </div>

                <div className="pt-8 flex flex-col gap-4">
                  <Button 
                    onClick={handleAiDraft} 
                    disabled={isGenerating}
                    className="h-16 bg-foreground text-background hover:bg-foreground/90 rounded-none font-black gap-3 text-lg"
                  >
                    {isGenerating ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                      <Wand2 className="h-6 w-6" />
                    )}
                    Generate AI Draft
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setStep(2)}
                    className="h-14 rounded-none font-black uppercase text-xs border-2"
                  >
                    Manual Initialization
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-8 border-4 border-dashed opacity-40 hover:opacity-100 transition-opacity">
              <h3 className="text-2xl font-black uppercase mb-4 italic">System Intelligence</h3>
              <p className="text-sm font-medium leading-relaxed">
                The AI engine analyzes historical rotation data, staff availability, and legal compliance rules to synthesize a balanced roster. All drafts are reviewable and editable before publication.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-4 p-6 bg-secondary/10">
              <div className="flex items-center gap-4">
                <Badge className="bg-foreground text-background px-4 py-2 rounded-none text-sm font-black uppercase border-2 border-foreground">
                  {formData.department}
                </Badge>
                <Badge variant="outline" className="px-4 py-2 rounded-none text-sm font-black uppercase border-2 border-foreground/20">
                  {new Date(parseInt(formData.year), parseInt(formData.month)-1).toLocaleString('default', { month: 'long' })} {formData.year}
                </Badge>
              </div>
              <div className="flex gap-2">
                <Button className="rounded-none font-black uppercase text-xs h-12 px-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <Save className="h-4 w-4 mr-2" />
                  Save Terminal
                </Button>
              </div>
            </div>

            {aiNotes && (
              <div className="p-6 border-l-8 border-black bg-secondary/30 italic font-medium text-sm">
                <span className="font-black block uppercase not-italic mb-2 tracking-widest text-[10px]">AI Assistant Notes:</span>
                "{aiNotes}"
              </div>
            )}

            <RosterEditor 
              key={rosterData ? 'ai-loaded' : 'manual'}
              days={31} 
              staffList={STAFF_LIST}
              initialData={rosterData}
            />
          </div>
        )}
      </div>
    </AppShell>
  );
}
