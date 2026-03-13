"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, RefreshCw, Shield, Bell, Database, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings Updated",
      description: "Global system variables have been synchronized.",
    });
  };

  return (
    <AppShell>
      <div className="space-y-8 md:space-y-12 animate-in fade-in duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Settings</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">System Configuration / Global Variables</p>
          </div>
          <Button onClick={handleSave} className="rounded-none font-black uppercase text-xs h-12 px-8">
            <Save className="h-4 w-4 mr-2" /> Save Changes
          </Button>
        </header>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl">
          {/* General Section */}
          <div className="space-y-8 p-6 md:p-8 border-2">
            <h2 className="text-xl md:text-2xl font-black border-b pb-4 flex items-center gap-2">
              <Globe className="h-5 w-5" /> General
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest">Hospital Name</label>
                <Input className="rounded-none border-2 font-bold" defaultValue="THQ HOSPITAL SILLANWALI" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest">Timezone</label>
                <Select defaultValue="pk">
                  <SelectTrigger className="rounded-none border-2">
                    <SelectValue placeholder="Select Zone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pk">GMT+5 (Islamabad/Karachi)</SelectItem>
                    <SelectItem value="uk">GMT+0 (London)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Security & Access */}
          <div className="space-y-8 p-6 md:p-8 border-2 bg-secondary/10">
            <h2 className="text-xl md:text-2xl font-black border-b pb-4 flex items-center gap-2">
              <Shield className="h-5 w-5" /> Security
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between group">
                <div>
                  <p className="text-xs font-black uppercase">Two-Factor Auth</p>
                  <p className="text-[10px] opacity-50">Require mobile confirmation</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between group">
                <div>
                  <p className="text-xs font-black uppercase">Auto-Logout</p>
                  <p className="text-[10px] opacity-50">Sign out after 15m inactivity</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="space-y-8 p-6 md:p-8 border-2">
            <h2 className="text-xl md:text-2xl font-black border-b pb-4 flex items-center gap-2">
              <Database className="h-5 w-5" /> Database
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-black uppercase">Google Sheets Sync</p>
                  <p className="text-[10px] opacity-50">Auto-sync staff database</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Button variant="outline" className="w-full rounded-none border-2 font-black uppercase text-[10px] h-10">
                <RefreshCw className="h-3 w-3 mr-2" /> Force Full Database Rebuild
              </Button>
            </div>
          </div>

          {/* Notifications */}
          <div className="space-y-8 p-6 md:p-8 border-2 bg-foreground text-background">
            <h2 className="text-xl md:text-2xl font-black border-b border-background/20 pb-4 flex items-center gap-2">
              <Bell className="h-5 w-5" /> Alerts
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black uppercase">Email Notifications</p>
                <Switch className="data-[state=checked]:bg-background data-[state=unchecked]:bg-background/20" />
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-black uppercase">Conflict Detection</p>
                <Switch defaultChecked className="data-[state=checked]:bg-background data-[state=unchecked]:bg-background/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}