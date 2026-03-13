
"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar, Filter, Wand2, ArrowRight } from "lucide-react";
import Link from "next/link";

const ROSTERS = [
  { id: "1", department: "EMERGENCY", month: "October", year: "2024", staffCount: 15, status: "Published" },
  { id: "2", department: "OPD", month: "October", year: "2024", staffCount: 12, status: "Draft" },
  { id: "3", department: "Gynae", month: "October", year: "2024", staffCount: 8, status: "Published" },
  { id: "4", department: "Admin", month: "September", year: "2024", staffCount: 10, status: "Published" },
];

export default function RostersPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">Roster Management</h1>
            <p className="text-muted-foreground mt-1">Create and manage duty rosters for all departments.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="shadow-sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button asChild className="shadow-md">
              <Link href="/rosters/create">
                <Plus className="h-4 w-4 mr-2" />
                New Roster
              </Link>
            </Button>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="bg-primary p-4 rounded-full">
            <Wand2 className="h-8 w-8 text-white" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-bold text-primary font-headline">AI-Powered Roster Draft</h3>
            <p className="text-sm text-muted-foreground">Automatically generate a optimized roster draft based on staff availability and departmental requirements.</p>
          </div>
          <Button asChild className="bg-accent hover:bg-accent/90 text-primary font-bold">
            <Link href="/rosters/create?ai=true">
              Start AI Assistant
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ROSTERS.map((roster) => (
            <Card key={roster.id} className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden bg-white">
              <CardHeader className="pb-2 border-b border-border/10 bg-secondary/20">
                <div className="flex items-center justify-between">
                  <Badge className={`rounded-full ${roster.status === 'Published' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'}`}>
                    {roster.status}
                  </Badge>
                  <span className="text-xs font-bold text-muted-foreground uppercase">{roster.month} {roster.year}</span>
                </div>
                <CardTitle className="text-xl font-bold mt-2 text-primary">{roster.department}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Plus className="h-4 w-4 mr-1 text-primary" />
                    <span>{roster.staffCount} Staff Members</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1 text-primary" />
                    <span>Monthly</span>
                  </div>
                </div>
                <Button asChild variant="ghost" className="w-full mt-6 justify-between text-primary font-bold hover:bg-secondary/50 rounded-xl">
                  <Link href={`/rosters/${roster.id}`}>
                    Manage Roster
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
