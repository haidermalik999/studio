
"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RefreshCw, Plus, Edit, Trash2, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const INITIAL_VACANCIES = [
  { id: "1", designation: "Medical Superintendent", bps: "19", sanctioned: 1, filled: 0, vacant: 1 },
  { id: "2", designation: "Principal Dental Surgeon", bps: "19", sanctioned: 1, filled: 0, vacant: 1 },
  { id: "3", designation: "APMO", bps: "19", sanctioned: 5, filled: 3, vacant: 2 },
  { id: "4", designation: "APWMO", bps: "19", sanctioned: 3, filled: 1, vacant: 2 },
  { id: "5", designation: "Senior Consultant", bps: "19", sanctioned: 1, filled: 0, vacant: 1 },
  { id: "6", designation: "Consultant Anesthetist", bps: "18", sanctioned: 2, filled: 0, vacant: 2 },
  { id: "7", designation: "Consultant Paediatrician", bps: "18", sanctioned: 3, filled: 1, vacant: 2 },
  { id: "8", designation: "Consultant Physician", bps: "18", sanctioned: 1, filled: 0, vacant: 1 },
  { id: "32", designation: "Charge Nurse", bps: "16", sanctioned: 22, filled: 22, vacant: 0 },
];

export default function VacancyPage() {
  const [vacancies, setVacancies] = useState(INITIAL_VACANCIES);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState<any>(null);
  const { toast } = useToast();

  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const [currentDate, setCurrentDate] = useState<string | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    setCurrentDate(new Date().toLocaleDateString());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const s = parseInt(formData.get('sanctioned') as string) || 0;
    const f = parseInt(formData.get('filled') as string) || 0;
    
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
    setIsDialogOpen(false);
    setEditingVacancy(null);
  };

  const deleteVacancy = (id: string) => {
    setVacancies(vacancies.filter(v => v.id !== id));
    toast({ title: "POST REMOVED", variant: "destructive" });
  };

  const totals = vacancies.reduce((acc, curr) => ({
    sanctioned: acc.sanctioned + curr.sanctioned,
    filled: acc.filled + curr.filled,
    vacant: acc.vacant + curr.vacant
  }), { sanctioned: 0, filled: 0, vacant: 0 });

  return (
    <AppShell>
      <div className="space-y-6 md:space-y-12 animate-in fade-in duration-500 max-w-[1200px] mx-auto">
        <header className="flex flex-col items-center text-center gap-4 mb-8">
          <h1 className="text-xl md:text-3xl font-black uppercase tracking-tight leading-tight border-b-4 border-black pb-2 px-4">
            VACANCY POSITION THQ HOSPITAL SILLANWALI DISTRICT SARGODHA
          </h1>
          <div className="flex gap-2 no-print">
            <Button variant="outline" size="sm" onClick={() => { setIsSyncing(true); setTimeout(() => setIsSyncing(false), 1000); }} disabled={isSyncing} className="rounded-none border-2 border-black font-black uppercase text-[10px] h-9">
              <RefreshCw className={`h-3 w-3 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
              Auto-Sync
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" onClick={() => { setEditingVacancy(null); setIsDialogOpen(true); }} className="rounded-none border-2 border-black font-black uppercase text-[10px] h-9 px-6">
                  <Plus className="h-3 w-3 mr-2" /> Add Position
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-none border-4 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase">
                    {editingVacancy ? "Edit Post" : "Add Post"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSave} className="space-y-4 pt-4">
                  <div className="space-y-1">
                    <Label className="text-[10px] font-black uppercase">Designation</Label>
                    <Input name="designation" defaultValue={editingVacancy?.designation} required className="rounded-none border-2 border-black font-bold" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">BPS</Label>
                      <Input name="bps" defaultValue={editingVacancy?.bps} required className="rounded-none border-2 border-black font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Sanctioned</Label>
                      <Input name="sanctioned" type="number" defaultValue={editingVacancy?.sanctioned} required className="rounded-none border-2 border-black font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Filled</Label>
                      <Input name="filled" type="number" defaultValue={editingVacancy?.filled} required className="rounded-none border-2 border-black font-bold" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="flex-1 h-12 rounded-none border-2 border-black font-black uppercase text-xs">
                      <X className="h-4 w-4 mr-2" /> Cancel
                    </Button>
                    <Button type="submit" className="flex-1 h-12 rounded-none bg-black text-white font-black uppercase text-xs hover:bg-black/90">
                      <Save className="h-4 w-4 mr-2" /> Save Changes
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <div className="border-4 border-black bg-white overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <Table className="border-collapse">
            <TableHeader className="bg-secondary/80 text-black border-b-4 border-black">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-black uppercase text-[10px] text-black border-r-2 border-black text-center w-16">Sr. No</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-black border-r-2 border-black px-6">Name of Post/Designation</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-black border-r-2 border-black text-center w-24">BPS</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-black border-r-2 border-black text-center w-32">Sanctioned</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-black border-r-2 border-black text-center w-32">Filled</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-black border-r-2 border-black text-center w-32">Vacant</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-black text-right no-print">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vacancies.map((v, index) => (
                <TableRow key={v.id} className="hover:bg-secondary/10 group border-b-2 border-black last:border-0">
                  <TableCell className="text-center font-bold border-r-2 border-black text-xs">{index + 1}</TableCell>
                  <TableCell className="font-bold border-r-2 border-black px-6 py-4">{v.designation}</TableCell>
                  <TableCell className="text-center font-black border-r-2 border-black">{v.bps}</TableCell>
                  <TableCell className="text-center font-medium border-r-2 border-black">{v.sanctioned}</TableCell>
                  <TableCell className="text-center font-bold border-r-2 border-black">{v.filled}</TableCell>
                  <TableCell className="text-center border-r-2 border-black">
                    <span className={`font-black ${v.vacant > 0 ? 'text-black' : 'text-black/30'}`}>
                      {v.vacant}
                    </span>
                  </TableCell>
                  <TableCell className="text-right no-print">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button onClick={() => { setEditingVacancy(v); setIsDialogOpen(true); }} variant="ghost" size="icon" className="h-8 w-8 hover:bg-black hover:text-white rounded-none border border-transparent hover:border-black">
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button onClick={() => deleteVacancy(v.id)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive hover:text-white rounded-none">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter className="bg-black text-white font-black uppercase text-xs">
              <TableRow>
                <TableCell colSpan={3} className="text-right pr-6 py-6">Total Positions</TableCell>
                <TableCell className="text-center border-l border-white/20">{totals.sanctioned}</TableCell>
                <TableCell className="text-center border-l border-white/20">{totals.filled}</TableCell>
                <TableCell className="text-center border-l border-white/20">{totals.vacant}</TableCell>
                <TableCell className="no-print"></TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>

        <div className="flex justify-between items-start pt-8 border-t-2 border-black/10 text-[10px] font-black uppercase tracking-widest opacity-40">
          <div className="space-y-1">
            <p>Report ID: VCN-{currentYear || "..."}-01</p>
            <p>Generated: {currentDate || "..."}</p>
          </div>
          <div className="text-right">
            <p>THQ HOSPITAL SILLANWALI</p>
            <p>DISTRICT SARGODHA, PK</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
