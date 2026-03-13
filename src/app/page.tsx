
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, ClipboardCheck, TrendingUp } from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Total Staff", value: "124", icon: Users, color: "text-blue-600" },
    { label: "Active Rosters", value: "8", icon: Calendar, color: "text-cyan-600" },
    { label: "Vacant Positions", value: "15", icon: TrendingUp, color: "text-emerald-600" },
    { label: "Staff Present Today", value: "42", icon: ClipboardCheck, color: "text-orange-600" },
  ];

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">Hospital Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Administrator. Here's what's happening today at THQ Hospital Sillanwali.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Recent Rosters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { dept: "EMERGENCY", month: "October 2024", status: "Published" },
                  { dept: "OPD", month: "October 2024", status: "Draft" },
                  { dept: "Gynae", month: "October 2024", status: "Published" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                    <div>
                      <p className="font-medium text-primary">{item.dept}</p>
                      <p className="text-sm text-muted-foreground">{item.month}</p>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.status === 'Published' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="col-span-3 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Staff Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg border-l-4 border-orange-500 bg-orange-50 text-sm">
                  <p className="font-semibold text-orange-800">Understaffing Warning</p>
                  <p className="text-orange-700">EMERGENCY Night shift for 24th Oct needs 2 more Charge Nurses.</p>
                </div>
                <div className="p-4 rounded-lg border-l-4 border-blue-500 bg-blue-50 text-sm">
                  <p className="font-semibold text-blue-800">Upcoming Sync</p>
                  <p className="text-blue-700">Google Sheets auto-sync scheduled for 11:59 PM tonight.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
