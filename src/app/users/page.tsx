import { AppShell } from "@/components/layout/app-shell";

export default function UsersPage() {
  return (
    <AppShell>
      <div className="space-y-12">
        <header className="border-b pb-8">
          <h1 className="text-6xl md:text-8xl font-black leading-none">Users</h1>
          <p className="text-muted-foreground mt-4 text-xl lowercase italic">Account Management / Permissions</p>
        </header>
        <div className="grid gap-0 border-2">
          <div className="p-6 border-b-2 flex justify-between items-center bg-foreground text-background">
            <span className="font-black uppercase text-xs tracking-widest">Username</span>
            <span className="font-black uppercase text-xs tracking-widest">Role</span>
          </div>
          <div className="p-6 flex justify-between items-center border-b last:border-0 hover:bg-secondary/20 transition-colors">
            <span className="font-black text-lg md:text-2xl uppercase">admin_super</span>
            <span className="text-[10px] border-2 px-3 py-1 font-black uppercase tracking-tighter bg-foreground text-background">Super Admin</span>
          </div>
          <div className="p-6 flex justify-between items-center border-b last:border-0 hover:bg-secondary/20 transition-colors opacity-50">
            <span className="font-black text-lg md:text-2xl uppercase italic">staff_medical</span>
            <span className="text-[10px] border-2 px-3 py-1 font-black uppercase tracking-tighter">Staff View</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
