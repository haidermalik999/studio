"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Users, CalendarDays, ClipboardList, Settings, UserCircle, LogOut, FileText, Smartphone, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: CalendarDays, label: "Rosters", href: "/rosters" },
    { icon: ClipboardList, label: "Shifts", href: "/shifts" },
    { icon: Users, label: "Staff", href: "/staff" },
    { icon: FileText, label: "Vacancies", href: "/vacancies" },
    { icon: Smartphone, label: "Editor", href: "/editor" },
    { icon: UserCircle, label: "Users", href: "/users" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden font-body">
        <Sidebar className="border-r-2 transition-none">
          <SidebarHeader className="p-8 border-b-2">
            <div className="flex flex-col gap-1">
              <h2 className="font-black text-3xl leading-none tracking-tighter">MEDIROSTER</h2>
              <p className="text-[10px] uppercase tracking-[0.4em] font-black opacity-30">SILLANWALI / THQ</p>
            </div>
          </SidebarHeader>
          <SidebarContent className="px-4 py-8">
            <SidebarGroup>
              <SidebarMenu>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.href}
                      className={`transition-all duration-100 py-8 px-6 hover:bg-foreground hover:text-background border-b border-foreground/5 last:border-0 ${pathname === item.href ? 'bg-foreground text-background font-black shadow-lg' : 'text-foreground'}`}
                    >
                      <Link href={item.href} className="flex items-center gap-6">
                        <item.icon className="h-5 w-5" />
                        <span className="text-[10px] uppercase font-black tracking-[0.2em]">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <div className="mt-auto p-8 border-t-2 bg-secondary/10">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <p className="text-xs font-black uppercase">Administrator</p>
                <p className="text-[10px] opacity-40 lowercase tracking-widest font-bold">session: active</p>
              </div>
              <button className="hover:opacity-50 transition-transform active:scale-90">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Sidebar>
        <SidebarInset className="flex flex-col bg-background">
          <header className="h-20 border-b-2 flex items-center px-6 md:px-12 sticky top-0 z-30 bg-background/95 backdrop-blur-sm">
            <SidebarTrigger className="md:hidden p-2 hover:bg-secondary border-2 mr-4">
              <Menu className="h-6 w-6" />
            </SidebarTrigger>
            <div className="ml-auto flex items-center gap-4">
              <div className="hidden sm:block text-[10px] font-black uppercase tracking-[0.3em] border-2 px-4 py-2 bg-foreground text-background">
                SYSTEM ACCESS: ROOT
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-[1400px] mx-auto p-6 md:p-12 lg:p-20 animate-in fade-in slide-in-from-bottom-4 duration-200">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}