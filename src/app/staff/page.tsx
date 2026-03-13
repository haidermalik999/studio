
"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search, RefreshCw, FileUp, Edit, Trash2, Filter, Save, Lock, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const INITIAL_STAFF = [
  { id: "268937", employeeName: "Aliza Ramzan", designation: "Anthropometric Asst.", category: "Others", phoneNo: "0300-1234567" },
  { id: "283870", employeeName: "Muhammad Nisar", designation: "Tehsil TB Asst.", category: "Others", phoneNo: "0301-7654321" },
  { id: "210161", employeeName: "M. Danial Azhar", designation: "Computer Operator", category: "Admin", phoneNo: "0302-1122334" },
  { id: "13621", employeeName: "Rubina Malik", designation: "Charge Nurse", category: "Nurses", phoneNo: "0303-4455667" },
  { id: "104436", employeeName: "Dr Akhter Abbas", designation: "Consultant Paed.", category: "Consultants", phoneNo: "0304-9988776" },
];

export default function StaffPage() {
  const [isLocked, setIsLocked] = useState(true);
  const [pinInput, setPinInput] = useState("");
  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const [editingStaff, setEditingStaff] = useState<any>(null);
  const { toast } = useToast();

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const systemPin = localStorage.getItem("staffDbPin") || "1234";
    if (pinInput === systemPin) {
      setIsLocked(false);
      toast({ title: "DATABASE_UNLOCKED", description: "Personnel records accessible." });
    } else {
      toast({ variant: "destructive", title: "ACCESS_DENIED", description: "Invalid security PIN." });
      setPinInput("");
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const updatedStaff = {
      id: editingStaff?.id || Math.random().toString(36).substr(2, 6),
      employeeName: formData.get('name') as string,
      designation: formData.get('designation') as string,
      category: formData.get('category') as string,
      phoneNo: formData.get('phone') as string,
    };

    if (editingStaff) {
      setStaffList(staffList.map(s => s.id === editingStaff.id ? updatedStaff : s));
      toast({ title: "RECORD UPDATED" });
    } else {
      setStaffList([...staffList, updatedStaff]);
      toast({ title: "RECORD CREATED" });
    }
    setEditingStaff(null);
  };

  const deleteStaff = (id: string) => {
    setStaffList(staffList.filter(s => s.id !== id));
    toast({ title: "RECORD DELETED", variant: "destructive" });
  };

  const filteredStaff = staffList.filter(s => 
    s.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLocked) {
    return (
      <AppShell>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="w-full max-w-sm space-y-8 p-12 border-4 bg-card shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <header className="text-center space-y-4">
              <div className="inline-flex items-center justify-center p-4 border-2">
                <Lock className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-black uppercase tracking-tighter">Database Locked</h2>
              <p className="text-[10px] font-black uppercase opacity-40">Personnel records require PIN validation</p>
            </header>
            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="space-y-1">
                <Label className="text-[10px] font-black uppercase tracking-widest">Access PIN</Label>
                <Input 
                  required
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="rounded-none border-2 font-bold h-12 text-center text-2xl tracking-[0.5em]"
                />
              </div>
              <Button type="submit" className="w-full h-12 rounded-none font-black uppercase text-xs">
                Unlock <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </form>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Staff</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">Personnel Records / Departmental Mapping</p>
          </div>
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <Button variant="outline" size="sm" className="flex-1 md:flex-none rounded-none border-2 font-black uppercase text-[10px] h-10">
              <FileUp className="h-3 w-3 mr-2" /> Import
            </Button>
            <Button variant="outline" size="sm" onClick={() => { setIsSyncing(true); setTimeout(() => setIsSyncing(false), 1000); }} className="flex-1 md:flex-none rounded-none border-2 font-black uppercase text-[10px] h-10">
              <RefreshCw className={`h-3 w-3 mr-2 ${isSyncing ? 'animate-spin' : ''}`} /> Sync
            </Button>
            
            <Dialog open={!!editingStaff || editingStaff === null} onOpenChange={(open) => !open && setEditingStaff(null)}>
              <DialogTrigger asChild>
                <Button size="sm" onClick={() => setEditingStaff(null)} className="flex-1 md:flex-none rounded-none font-black uppercase text-[10px] h-10 px-6">
                  <Plus className="h-4 w-4 mr-2" /> Add Record
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-none border-4">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
                    {editingStaff ? "Edit Staff" : "Add Staff"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSave} className="space-y-4 pt-4">
                  <div className="space-y-1">
                    <Label className="text-[10px] font-black uppercase">Full Name</Label>
                    <Input name="name" defaultValue={editingStaff?.employeeName} required className="rounded-none border-2 font-bold" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[10px] font-black uppercase">Designation</Label>
                    <Input name="designation" defaultValue={editingStaff?.designation} required className="rounded-none border-2 font-bold" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Category</Label>
                      <Input name="category" defaultValue={editingStaff?.category} required className="rounded-none border-2 font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Phone</Label>
                      <Input name="phone" defaultValue={editingStaff?.phoneNo} required className="rounded-none border-2 font-bold" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 rounded-none font-black uppercase text-xs">
                    <Save className="h-4 w-4 mr-2" /> Save Record
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="SEARCH BY NAME, ID OR DESIGNATION..." 
              className="pl-12 h-14 rounded-none border-2 font-bold bg-secondary/10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" onClick={() => setIsLocked(true)} className="h-14 rounded-none border-2 font-black uppercase text-xs px-8">
            <Lock className="h-4 w-4 mr-2" /> Re-Lock
          </Button>
        </div>

        <div className="border-2 overflow-x-auto bg-background">
          <Table>
            <TableHeader className="bg-foreground text-background">
              <TableRow className="hover:bg-foreground border-b-2">
                <TableHead className="font-black uppercase text-[10px] text-background">ID</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background">Name</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background">Designation</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background">Category</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => (
                <TableRow key={staff.id} className="hover:bg-secondary/20 transition-colors group">
                  <TableCell className="font-black text-xs">{staff.id}</TableCell>
                  <TableCell className="font-bold">{staff.employeeName}</TableCell>
                  <TableCell className="text-xs opacity-60 uppercase">{staff.designation}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="rounded-none border-foreground/20 text-[8px] font-black uppercase">
                      {staff.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button onClick={() => setEditingStaff(staff)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-foreground hover:text-background rounded-none">
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button onClick={() => deleteStaff(staff.id)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground rounded-none">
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
