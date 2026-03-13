
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, UserCog, MoreVertical } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const EMPLOYMENT_MODES = [
  "Regular",
  "Contract",
  "Lumpsump",
  "Adhoc",
  "Third Party Contract",
  "Janitorial",
  "Security",
  "Linen",
  "Waste Management"
];

const MOCK_STAFF = [
  { id: "1", name: "Dr. Ahmed", mode: "Regular", designation: "Consultant" },
  { id: "2", name: "Zainab Bibi", mode: "Janitorial", designation: "Sanitary Worker" },
  { id: "3", name: "Muhammad Ali", mode: "Security", designation: "Guard" },
  { id: "4", name: "Sara Khan", mode: "Contract", designation: "Nurse" },
  { id: "5", name: "Abbas Shah", mode: "Lumpsump", designation: "Technician" },
  { id: "6", name: "Fiaz Ahmed", mode: "Waste Management", designation: "Worker" },
];

export default function EmploymentModesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeMode, setActiveMode] = useState("all");

  const filteredStaff = MOCK_STAFF.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          staff.designation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMode = activeMode === "all" || staff.mode === activeMode;
    return matchesSearch && matchesMode;
  });

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Employment</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">Status Classification / Resource Allocation</p>
          </div>
          <Button variant="outline" className="rounded-none border-2 font-black uppercase text-[10px] h-10">
            <Filter className="h-3 w-3 mr-2" /> Advanced Filter
          </Button>
        </header>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 opacity-40" />
          <Input 
            placeholder="FILTER PERSONNEL BY NAME OR ROLE..." 
            className="pl-12 h-14 rounded-none border-2 font-bold bg-secondary/10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveMode}>
          <div className="overflow-x-auto pb-4">
            <TabsList className="bg-transparent h-auto gap-2 flex-nowrap inline-flex">
              <TabsTrigger value="all" className="rounded-none border-2 font-black uppercase text-[10px] px-6 py-3 data-[state=active]:bg-foreground data-[state=active]:text-background">
                ALL MODES
              </TabsTrigger>
              {EMPLOYMENT_MODES.map(mode => (
                <TabsTrigger key={mode} value={mode} className="rounded-none border-2 font-black uppercase text-[10px] px-6 py-3 data-[state=active]:bg-foreground data-[state=active]:text-background">
                  {mode}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value={activeMode} className="mt-8">
            <div className="border-2 bg-background shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <Table>
                <TableHeader className="bg-foreground text-background">
                  <TableRow className="hover:bg-foreground">
                    <TableHead className="text-background font-black uppercase text-[10px] h-14">Personnel ID</TableHead>
                    <TableHead className="text-background font-black uppercase text-[10px] h-14">Full Name</TableHead>
                    <TableHead className="text-background font-black uppercase text-[10px] h-14">Designation</TableHead>
                    <TableHead className="text-background font-black uppercase text-[10px] h-14">Employment Mode</TableHead>
                    <TableHead className="text-background font-black uppercase text-[10px] h-14 text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStaff.length > 0 ? (
                    filteredStaff.map((staff) => (
                      <TableRow key={staff.id} className="hover:bg-secondary/20 transition-colors border-b-2">
                        <TableCell className="font-black text-xs">#{staff.id.padStart(4, '0')}</TableCell>
                        <TableCell className="font-bold text-lg">{staff.name}</TableCell>
                        <TableCell className="text-xs uppercase font-medium opacity-60">{staff.designation}</TableCell>
                        <TableCell>
                          <Badge className="rounded-none border-2 font-black text-[8px] uppercase px-3 py-1">
                            {staff.mode}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-foreground hover:text-background rounded-none">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="h-48 text-center text-xs font-black uppercase opacity-20 italic">
                        No records found for the selected mode.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
