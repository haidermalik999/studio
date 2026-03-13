
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RefreshCw, Plus, Edit, Trash2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const INITIAL_VACANCIES = [
  { id: "1", designation: "Medical Officer", bps: "17", sanctioned: 20, filled: 12, vacant: 8 },
  { id: "2", designation: "Charge Nurse", bps: "16", sanctioned: 45, filled: 38, vacant: 7 },
  { id: "3", designation: "Consultant Paediatrician", bps: "18", sanctioned: 2, filled: 1, vacant: 1 },
  { id: "4", designation: "Pharmacist", bps: "17", sanctioned: 4, filled: 4, vacant: 0 },
  { id: "5", designation: "Computer Operator", bps: "12", sanctioned: 6, filled: 3, vacant: 3 },
];

export default function VacancyPage() {
  const [vacancies, setVacancies] = useState(INITIAL_VACANCIES);
  const [isSyncing, setIsSyncing] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState<any>(null);
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const s = parseInt(formData.get('sanctioned') as string);
    const f = parseInt(formData.get('filled') as string);
    
    const updated = {
      id: editingVacancy?.id || Math.random().toString(36).substr(2, 6),
      designation: formData.get('designation') as string,
      bps: formData.get('bps') as string,
      sanctioned: s,
      filled: f,
      vacant: Math.max(0, s - f),
    };

    if (editingVacancy) {
      setVacancies(vacancies.map(v => v.id === editingVacancy.id ? updated : v));
      toast({ title: "POST UPDATED" });
    } else {
      setVacancies([...vacancies, updated]);
      toast({ title: "POST ADDED" });
    }
    setEditingVacancy(null);
  };

  const deleteVacancy = (id: string) => {
    setVacancies(vacancies.filter(v => v.id !== id));
    toast({ title: "POST REMOVED", variant: "destructive" });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Vacancies</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">Sanctioned Posts / Actual Strength</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => { setIsSyncing(true); setTimeout(() => setIsSyncing(false), 1000); }} disabled={isSyncing} className="rounded-none border-2 font-black uppercase text-[10px] h-10">
              <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
              Auto-Sync
            </Button>
            
            <Dialog open={!!editingVacancy || editingVacancy === null} onOpenChange={(open) => !open && setEditingVacancy(null)}>
              <DialogTrigger asChild>
                <Button onClick={() => setEditingVacancy(null)} className="rounded-none font-black uppercase text-[10px] h-10 px-6">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Position
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-none border-4">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase">
                    {editingVacancy ? "Edit Post" : "Add Post"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSave} className="space-y-4 pt-4">
                  <div className="space-y-1">
                    <Label className="text-[10px] font-black uppercase">Designation</Label>
                    <Input name="designation" defaultValue={editingVacancy?.designation} required className="rounded-none border-2 font-bold" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">BPS</Label>
                      <Input name="bps" defaultValue={editingVacancy?.bps} required className="rounded-none border-2 font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Sanctioned</Label>
                      <Input name="sanctioned" type="number" defaultValue={editingVacancy?.sanctioned} required className="rounded-none border-2 font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Filled</Label>
                      <Input name="filled" type="number" defaultValue={editingVacancy?.filled} required className="rounded-none border-2 font-bold" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 rounded-none font-black uppercase text-xs">
                    <Save className="h-4 w-4 mr-2" /> Save Changes
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <div className="grid gap-0 border-2 grid-cols-3 bg-foreground">
          {[
            { label: "Total Sanctioned", val: vacancies.reduce((acc, v) => acc + v.sanctioned, 0), color: "bg-background" },
            { label: "Total Filled", val: vacancies.reduce((acc, v) => acc + v.filled, 0), color: "bg-secondary/20" },
            { label: "Total Vacant", val: vacancies.reduce((acc, v) => acc + v.vacant, 0), color: "bg-background" }
          ].map((stat, i) => (
            <div key={i} className={`p-6 border-r last:border-0 ${stat.color}`}>
              <p className="text-[8px] font-black uppercase opacity-40 mb-2">{stat.label}</p>
              <p className="text-2xl md:text-5xl font-black">{stat.val}</p>
            </div>
          ))}
        </div>

        <div className="border-2 bg-background">
          <Table>
            <TableHeader className="bg-foreground text-background">
              <TableRow className="hover:bg-foreground">
                <TableHead className="font-black uppercase text-[10px] text-background">Designation</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background text-center">BPS</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background text-center">Sanc.</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background text-center">Fill.</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background text-center">Vacant</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vacancies.map((v) => (
                <TableRow key={v.id} className="hover:bg-secondary/20 group">
                  <TableCell className="font-bold">{v.designation}</TableCell>
                  <TableCell className="text-center font-black">{v.bps}</TableCell>
                  <TableCell className="text-center font-medium">{v.sanctioned}</TableCell>
                  <TableCell className="text-center font-bold text-foreground/60">{v.filled}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={v.vacant > 0 ? "destructive" : "outline"} className="rounded-none font-black px-2">
                      {v.vacant}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button onClick={() => setEditingVacancy(v)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-foreground hover:text-background rounded-none">
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button onClick={() => deleteVacancy(v.id)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground rounded-none">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppShell>
  );
}
