import { AppShell } from "@/components/layout/app-shell";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="space-y-12">
        <header className="border-b pb-8">
          <h1 className="text-6xl md:text-8xl font-black leading-none">Settings</h1>
          <p className="text-muted-foreground mt-4 text-xl lowercase italic">System Configuration / Global Variables</p>
        </header>
        <div className="space-y-8 max-w-2xl">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest">Hospital Name</label>
            <input type="text" className="w-full border p-4 bg-transparent outline-none focus:bg-foreground focus:text-background transition-colors" defaultValue="THQ HOSPITAL SILLANWALI" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest">System Language</label>
            <select className="w-full border p-4 bg-transparent outline-none appearance-none">
              <option>ENGLISH (UK)</option>
              <option>URDU</option>
            </select>
          </div>
        </div>
      </div>
    </AppShell>
  );
}