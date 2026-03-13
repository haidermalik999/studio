
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ClipboardList, Printer, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PublicRosterView() {
  // Static mocked data for public view
  const staff = ["Dr. Ahmed", "Dr. Fatima", "Dr. Usman", "Nurse Ayesha", "Nurse Sara"];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-secondary/30 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-8 rounded-3xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-primary p-3 rounded-2xl shadow-lg">
              <ClipboardList className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary font-headline">THQ Hospital Sillanwali</h1>
              <p className="text-muted-foreground font-bold tracking-tight">MONTHLY DUTY ROSTER - OCTOBER 2024</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl font-bold border-2">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button className="rounded-xl font-bold shadow-lg" onClick={() => window.print()}>
              <Printer className="h-4 w-4 mr-2" />
              Print Roster
            </Button>
          </div>
        </header>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-border/50">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-primary">
                <TableRow className="hover:bg-primary border-none">
                  <TableHead className="text-white font-bold h-16 min-w-[100px] border-r border-white/10">DATE / DAY</TableHead>
                  {staff.map(s => (
                    <TableHead key={s} className="text-white font-bold h-16 min-w-[150px] border-r border-white/10 text-center uppercase text-xs">
                      {s}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {days.map(day => (
                  <TableRow key={day} className="h-12 border-b border-border/50 hover:bg-secondary/50 transition-colors">
                    <TableCell className="font-bold border-r border-border/50 text-center">
                      <div className="text-primary">{day}</div>
                      <div className="text-[10px] text-muted-foreground">OCT</div>
                    </TableCell>
                    {staff.map((s, i) => {
                      const shift = (day + i) % 4 === 0 ? 'OFF' : (day + i) % 3 === 0 ? 'Night' : (day + i) % 2 === 0 ? 'Evening' : 'Morning';
                      return (
                        <TableCell key={`${day}-${s}`} className="text-center border-r border-border/50">
                          <Badge 
                            variant="secondary" 
                            className={`rounded-lg px-2 py-1 text-[10px] font-bold uppercase ${
                              shift === 'Morning' ? 'bg-blue-100 text-blue-700' :
                              shift === 'Evening' ? 'bg-orange-100 text-orange-700' :
                              shift === 'Night' ? 'bg-indigo-100 text-indigo-700' :
                              'bg-secondary text-muted-foreground'
                            }`}
                          >
                            {shift}
                          </Badge>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <footer className="grid md:grid-cols-2 gap-8 text-sm">
          <div className="bg-white/50 p-6 rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-center">
            <div className="h-16 w-48 border-b border-black/20 mb-4" />
            <p className="font-bold text-foreground">Verified & Prepared By</p>
            <p className="text-muted-foreground">Head of Department (MOD)</p>
          </div>
          <div className="bg-white/50 p-6 rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-center">
            <div className="h-16 w-48 border-b border-black/20 mb-4" />
            <p className="font-bold text-foreground">Countersigned By</p>
            <p className="text-muted-foreground">Medical Superintendent / DMS</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
