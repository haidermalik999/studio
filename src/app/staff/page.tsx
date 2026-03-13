
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, RefreshCw, Download, FileSpreadsheet, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const INITIAL_STAFF = [
  { id: "268937", employeeName: "Aliza Ramzan", cnic: "3320270627034", designation: "Anthropometric / Counselling Assistant", phoneNo: "0300-1234567", category: "Others" },
  { id: "283870", employeeName: "Muhammad Nisar", cnic: "3840518418257", designation: "Tehsil TB Assistant", phoneNo: "0301-7654321", category: "Others" },
  { id: "210161", employeeName: "Muhammad Danial Azhar", cnic: "3840521917347", designation: "Computer Operator", phoneNo: "0302-1122334", category: "Admin" },
  { id: "13621", employeeName: "Rubina Malik", cnic: "3840564553792", designation: "Charge Nurse", phoneNo: "0303-4455667", category: "Charge Nurse" },
  { id: "104436", employeeName: "Dr Akhter Abbas Khan", cnic: "3830139966463", designation: "Consultant Paediatrician", phoneNo: "0304-9988776", category: "Consultants" },
];

export default function StaffPage() {
  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const { toast } = useToast();

  const filteredStaff = staffList.filter(s => 
    s.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.includes(searchTerm)
  );

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast({
        title: "Sync Successful",
        description: "Staff data synchronized with Google Sheets.",
      });
    }, 1500);
  };

  const handleDownload = () => {
    toast({
      title: "Exporting Data",
      description: "Preparing Excel download...",
    });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">Staff Database</h1>
            <p className="text-muted-foreground mt-1">Manage hospital personnel information and categories.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleSync} disabled={isSyncing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
              Sync with Sheets
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Staff
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <div className="md:col-span-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name, ID or designation..." 
                className="pl-10 h-11 bg-white border-none shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <Button variant="outline" className="h-11 border-none shadow-sm bg-white">
            <FileSpreadsheet className="h-4 w-4 mr-2 text-emerald-600" />
            Bulk Upload
          </Button>
        </div>

        <div className="rounded-2xl border-none shadow-sm bg-white overflow-hidden">
          <Table>
            <TableHeader className="bg-secondary/30">
              <TableRow>
                <TableHead className="font-bold">ID</TableHead>
                <TableHead className="font-bold">Name</TableHead>
                <TableHead className="font-bold">Designation</TableHead>
                <TableHead className="font-bold">Category</TableHead>
                <TableHead className="font-bold">Phone</TableHead>
                <TableHead className="text-right font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.length > 0 ? filteredStaff.map((staff) => (
                <TableRow key={staff.id} className="hover:bg-secondary/10 transition-colors">
                  <TableCell className="font-medium text-primary">{staff.id}</TableCell>
                  <TableCell className="font-semibold">{staff.employeeName}</TableCell>
                  <TableCell className="text-muted-foreground">{staff.designation}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-normal rounded-lg">
                      {staff.category}
                    </Badge>
                  </TableCell>
                  <TableCell>{staff.phoneNo}</TableCell>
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
              )) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground italic">
                    No staff found matching your criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppShell>
  );
}
