
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Download, Plus, Edit, Trash2 } from "lucide-react";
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
  const { toast } = useToast();

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast({ title: "Sync Successful", description: "Vacancy data updated from Google Sheets." });
    }, 1200);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">Vacancy Positions</h1>
            <p className="text-muted-foreground mt-1">Track and manage sanctioned vs filled hospital posts.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSync} disabled={isSyncing} className="rounded-xl border-2">
              <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
              Auto-Sync
            </Button>
            <Button className="rounded-xl font-bold shadow-lg">
              <Plus className="h-4 w-4 mr-2" />
              Add Position
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-primary/5 border-none shadow-sm rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Sanctioned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">77</div>
            </CardContent>
          </Card>
          <Card className="bg-emerald-50 border-none shadow-sm rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Filled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-700">58</div>
            </CardContent>
          </Card>
          <Card className="bg-orange-50 border-none shadow-sm rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Vacant</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-700">19</div>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-2xl border-none shadow-sm bg-white overflow-hidden">
          <Table>
            <TableHeader className="bg-secondary/30">
              <TableRow>
                <TableHead className="w-[80px] font-bold">Sr. No</TableHead>
                <TableHead className="font-bold">Designation</TableHead>
                <TableHead className="font-bold text-center">BPS</TableHead>
                <TableHead className="font-bold text-center">Sanctioned</TableHead>
                <TableHead className="font-bold text-center">Filled</TableHead>
                <TableHead className="font-bold text-center">Vacant</TableHead>
                <TableHead className="text-right font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vacancies.map((v, i) => (
                <TableRow key={v.id} className="hover:bg-secondary/10">
                  <TableCell className="text-muted-foreground font-mono">{i + 1}</TableCell>
                  <TableCell className="font-semibold text-primary">{v.designation}</TableCell>
                  <TableCell className="text-center font-bold">{v.bps}</TableCell>
                  <TableCell className="text-center">{v.sanctioned}</TableCell>
                  <TableCell className="text-center text-emerald-600 font-bold">{v.filled}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={v.vacant > 0 ? "destructive" : "secondary"} className="rounded-lg px-3">
                      {v.vacant}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="h-4 w-4" />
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
