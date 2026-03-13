
"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Users, CalendarDays, ClipboardList, Settings, UserCircle, LogOut, FileText, Smartphone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: CalendarDays, label: "Roster Management", href: "/rosters" },
    { icon: ClipboardList, label: "Shift Assignments", href: "/shifts" },
    { icon: Users, label: "Staff Database", href: "/staff" },
    { icon: FileText, label: "Vacancy Positions", href: "/vacancies" },
    { icon: Smartphone, label: "Mobile Word Editor", href: "/editor" },
    { icon: UserCircle, label: "User Management", href: "/users" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar className="border-r border-border/50">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <ClipboardList className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-primary leading-tight font-headline">MediRoster Pro</h2>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">THQ Sillanwali</p>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-6 py-2">MAIN NAVIGATION</SidebarGroupLabel>
              <SidebarMenu className="px-3">
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.href}
                      className={`hover:bg-secondary transition-colors duration-200 py-6 px-3 rounded-xl ${pathname === item.href ? 'text-primary font-bold' : 'text-muted-foreground'}`}
                    >
                      <Link href={item.href}>
                        <item.icon className={`h-5 w-5 ${pathname === item.href ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span className="ml-3 text-sm">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <div className="mt-auto p-4">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-secondary/50">
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarImage src="https://picsum.photos/seed/admin/100" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">Administrator</p>
                <p className="text-xs text-muted-foreground truncate">admin@thq.gov.pk</p>
              </div>
              <button className="text-muted-foreground hover:text-destructive transition-colors">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Sidebar>
        <SidebarInset className="flex flex-col bg-background">
          <header className="h-16 border-b border-border/50 flex items-center px-8 bg-white/50 backdrop-blur-md sticky top-0 z-20">
            <SidebarTrigger className="md:hidden" />
            <div className="ml-auto flex items-center gap-4">
              <div className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
                ADMIN ACCESS
              </div>
              <Link href="/public/roster" className="text-xs text-primary font-bold hover:underline">
                VIEW PUBLIC ROSTER
              </Link>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-8 scroll-smooth">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
