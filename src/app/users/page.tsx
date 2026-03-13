import { AppShell } from "@/components/layout/app-shell";

export default function UsersPage() {
  return (
    <AppShell>
      <div className="space-y-12">
        <header className="border-b pb-8">
          <h1 className="text-6xl md:text-8xl font-black leading-none">Users</h1>
          <p className="text-muted-foreground mt-4 text-xl lowercase italic">Account Management / Permissions</p>
        </header>
        <div className="grid gap-0 border">
          <div className="p-6 border-b flex justify-between items-center bg-foreground text-background">
            <span className="font-black uppercase text-xs">Username</span>
            <span className="font-black uppercase text-xs">Role</span>
          </div>
          <div className="p-6 flex justify-between items-center border-b last:border-0">
            <span className="font-bold">admin_root</span>
            <span className="text-xs border px-2 py-0.5 font-bold uppercase">Superuser</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}