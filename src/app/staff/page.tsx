"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, RefreshCw, Download, FileUp, Edit, Trash2, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const INITIAL_STAFF = [
  { id: "268937", employeeName: "Aliza Ramzan", designation: "Anthropometric Asst.", category: "Others", phoneNo: "0300-1234567" },
  { id: "283870", employeeName: "Muhammad Nisar", designation: "Tehsil TB Asst.", category: "Others", phoneNo: "0301-7654321" },
  { id: "210161", employeeName: "M. Danial Azhar", designation: "Computer Operator", category: "Admin", phoneNo: "0302-1122334" },
  { id: "13621", employeeName: "Rubina Malik", designation: "Charge Nurse", category: "Nurses", phoneNo: "0303-4455667" },
  { id: "104436", employeeName: "Dr Akhter Abbas", designation: "Consultant Paed.", category: "Consultants", phoneNo: "0304-9988776" },
];

export default function StaffPage() {
  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const { toast } = useToast();

  const handleImport = () => {
    toast({
      title: "Staff Import",
      description: "Awaiting CSV/XLSX file selection...",
    });
  };

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast({ title: "Sync Successful", description: "Database updated from Google Sheets." });
    }, 1500);
  };

  const filteredStaff = staffList.filter(s => 
    s.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Staff</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">Personnel Records / Departmental Mapping</p>
          </div>
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <Button onClick={handleImport} variant="outline" size="sm" className="flex-1 md:flex-none rounded-none border-2 font-black uppercase text-[10px] h-10">
              <FileUp className="h-3 w-3 mr-2" /> Import
            </Button>
            <Button variant="outline" size="sm" onClick={handleSync} className="flex-1 md:flex-none rounded-none border-2 font-black uppercase text-[10px] h-10">
              <RefreshCw className={`h-3 w-3 mr-2 ${isSyncing ? 'animate-spin' : ''}`} /> Sync
            </Button>
            <Button size="sm" className="flex-1 md:flex-none rounded-none font-black uppercase text-[10px] h-10 px-6">
              <Plus className="h-4 w-4 mr-2" /> Add Record
            </Button>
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
          <Button variant="outline" className="h-14 rounded-none border-2 font-black uppercase text-xs px-8">
            <Filter className="h-4 w-4 mr-2" /> Filter
          </Button>
        </div>

        <div className="border-2 overflow-x-auto bg-background">
          <Table>
            <TableHeader className="bg-foreground text-background">
              <TableRow className="hover:bg-foreground">
                <TableHead className="font-black uppercase text-[10px] text-background">ID</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background">Name</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background">Designation</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background">Category</TableHead>
                <TableHead className="font-black uppercase text-[10px] text-background text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => (
                <TableRow key={staff.id} className="hover:bg-secondary/20 transition-colors">
                  <TableCell className="font-black text-xs">{staff.id}</TableCell>
                  <TableCell className="font-bold">{staff.employeeName}</TableCell>
                  <TableCell className="text-xs opacity-60 uppercase">{staff.designation}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="rounded-none border-foreground/20 text-[8px] font-black uppercase">
                      {staff.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-foreground hover:text-background rounded-none">
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground rounded-none">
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