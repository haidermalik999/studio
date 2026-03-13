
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
import { Sparkles, Save, ChevronLeft, Loader2 } from "lucide-react";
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
    try {
      const staffAvailability = STAFF_LIST.map(s => ({
        id: s.id,
        name: s.name,
        designation: s.designation,
        availableDays: Array.from({length: 31}, (_, i) => i + 1)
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
      setStep(2);
      toast({
        title: "Draft Generated",
        description: "AI has created an initial balanced roster.",
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Could not generate AI draft. Please try manual entry.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Create New Roster</h1>
            <p className="text-muted-foreground">Set up shift schedules for your department.</p>
          </div>
        </div>

        {step === 1 ? (
          <Card className="border-none shadow-sm bg-white p-8">
            <div className="grid gap-6 max-w-md">
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={formData.department} onValueChange={(v) => setFormData({...formData, department: v})}>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EMERGENCY">EMERGENCY</SelectItem>
                    <SelectItem value="OPD">OPD</SelectItem>
                    <SelectItem value="Gynae">Gynae</SelectItem>
                    <SelectItem value="Indoor">Indoor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Month</Label>
                  <Select value={formData.month} onValueChange={(v) => setFormData({...formData, month: v})}>
                    <SelectTrigger className="h-11 rounded-xl">
                      <SelectValue placeholder="Month" />
                    </SelectTrigger>
                    <SelectContent>
                      {['01','02','03','04','05','06','07','08','09','10','11','12'].map(m => (
                        <SelectItem key={m} value={m}>{new Date(2024, parseInt(m)-1).toLocaleString('default', { month: 'long' })}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Year</Label>
                  <Input 
                    type="number" 
                    value={formData.year} 
                    onChange={(e) => setFormData({...formData, year: e.target.value})}
                    className="h-11 rounded-xl"
                  />
                </div>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <Button 
                  onClick={handleAiDraft} 
                  disabled={isGenerating}
                  className="h-12 bg-primary hover:bg-primary/90 rounded-xl font-bold gap-2 text-lg shadow-lg"
                >
                  {isGenerating ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Sparkles className="h-5 w-5" />
                  )}
                  Generate with AI Assistant
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setStep(2)}
                  className="h-12 rounded-xl font-bold border-2"
                >
                  Start Manual Entry
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold border-primary/20">
                  {formData.department}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 rounded-full text-sm">
                  {new Date(parseInt(formData.year), parseInt(formData.month)-1).toLocaleString('default', { month: 'long' })} {formData.year}
                </Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-xl font-bold border-2">
                  Export to PDF
                </Button>
                <Button className="rounded-xl font-bold shadow-lg gap-2">
                  <Save className="h-4 w-4" />
                  Save Roster
                </Button>
              </div>
            </div>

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
