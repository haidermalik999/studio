
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, FileUp, Edit, Trash2, Landmark, Save } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const INITIAL_DEPARTMENTS = [
  { id: "1", name: "EMERGENCY", code: "ER", activeStaff: 24 },
  { id: "2", name: "OPD", code: "OPD", activeStaff: 42 },
  { id: "3", name: "Gynae", code: "GYN", activeStaff: 18 },
  { id: "4", name: "Indoor", code: "IND", activeStaff: 30 },
  { id: "5", name: "OT", code: "OT", activeStaff: 12 },
  { id: "6", name: "IT", code: "IT", activeStaff: 4 },
];

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState(INITIAL_DEPARTMENTS);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const handleImport = () => {
    toast({
      title: "BULK_IMPORT_INITIATED",
      description: "Mapping departmental CSV records to terminal database.",
    });
  };

  const deleteDept = (id: string) => {
    setDepartments(departments.filter(d => d.id !== id));
    toast({ title: "DEPT_REMOVED", variant: "destructive" });
  };

  const filteredDepts = departments.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Departments</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">Organizational Structure / Site Mapping</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleImport} className="rounded-none border-2 font-black uppercase text-[10px] h-10 px-6">
              <FileUp className="h-3 w-3 mr-2" /> Import
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-none font-black uppercase text-[10px] h-10 px-6">
                  <Plus className="h-4 w-4 mr-2" /> New Dept
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-none border-4">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase">Create Department</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-1">
                    <Label className="text-[10px] font-black">Dept Name</Label>
                    <Input className="rounded-none border-2 font-bold" placeholder="E.G. RADIOLOGY" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[10px] font-black">Code</Label>
                    <Input className="rounded-none border-2 font-bold" placeholder="E.G. RAD" />
                  </div>
                  <Button className="w-full h-12 rounded-none font-black uppercase text-xs" onClick={() => toast({ title: "DEPT_REGISTERED" })}>
                    <Save className="h-4 w-4 mr-2" /> Register
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 opacity-40" />
          <Input 
            placeholder="SEARCH DEPARTMENTS..." 
            className="pl-12 h-14 rounded-none border-2 font-bold bg-secondary/10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDepts.map((dept) => (
            <div key={dept.id} className="p-6 md:p-8 border-2 bg-background hover:bg-foreground hover:text-background group transition-all cursor-pointer relative overflow-hidden">
              <Landmark className="absolute -right-4 -bottom-4 h-24 w-24 opacity-5 group-hover:opacity-10 transition-opacity" />
              <div className="flex justify-between items-start mb-6">
                <Badge className="rounded-none border-2 px-2 py-1 text-[8px] font-black uppercase group-hover:border-background group-hover:text-background">
                  {dept.code}
                </Badge>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-background hover:bg-background/20 rounded-none">
                    <Edit className="h-3.5 w-3.5" />
                  </Button>
                  <Button onClick={() => deleteDept(dept.id)} variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/20 rounded-none">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <h2 className="text-2xl md:text-4xl font-black leading-none uppercase mb-2">{dept.name}</h2>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-60 italic">
                {dept.activeStaff} Staff Allocated
              </p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
