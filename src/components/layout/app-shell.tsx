"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Users, CalendarDays, ClipboardList, Settings, UserCircle, LogOut, FileText, Smartphone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";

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
        <Sidebar className="border-r">
          <SidebarHeader className="p-8 border-b">
            <div className="flex flex-col gap-1">
              <h2 className="font-black text-2xl leading-none tracking-tighter">MEDIROSTER</h2>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">Sillanwali / THQ</p>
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
                      className={`transition-all duration-300 py-6 px-4 hover:bg-foreground hover:text-background ${pathname === item.href ? 'bg-foreground text-background font-black' : 'text-foreground'}`}
                    >
                      <Link href={item.href} className="flex items-center gap-4">
                        <item.icon className="h-4 w-4" />
                        <span className="text-xs uppercase font-bold tracking-widest">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <div className="mt-auto p-8 border-t">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <p className="text-xs font-black uppercase">Admin</p>
                <p className="text-[10px] opacity-40 lowercase">root@thq.local</p>
              </div>
              <button className="hover:opacity-50 transition-opacity">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Sidebar>
        <SidebarInset className="flex flex-col bg-background">
          <header className="h-16 border-b flex items-center px-8 sticky top-0 z-20 bg-background/80 backdrop-blur-md">
            <SidebarTrigger className="md:hidden" />
            <div className="ml-auto flex items-center gap-8">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] border px-2 py-1">
                ACCESS: LEVEL 0
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-8 md:p-12">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}