
"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Shield, Database, Lock, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();
  const [staffPin, setStaffPin] = useState("");
  const [showPin, setShowPin] = useState(false);

  useEffect(() => {
    const savedPin = localStorage.getItem("staffDbPin") || "1234";
    setStaffPin(savedPin);
  }, []);

  const handleSaveSettings = () => {
    localStorage.setItem("staffDbPin", staffPin);
    toast({
      title: "SETTINGS_SYNCHRONIZED",
      description: "Global security variables and database PIN updated.",
    });
  };

  return (
    <AppShell>
      <div className="space-y-8 md:space-y-12 animate-in fade-in duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Settings</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">System Configuration / Terminal Security</p>
          </div>
          <Button onClick={handleSaveSettings} className="rounded-none font-black uppercase text-xs h-12 px-8">
            <Save className="h-4 w-4 mr-2" /> Sync Changes
          </Button>
        </header>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl">
          {/* Security & Access */}
          <div className="space-y-8 p-6 md:p-8 border-2 bg-secondary/10">
            <h2 className="text-xl md:text-2xl font-black border-b pb-4 flex items-center gap-2">
              <Shield className="h-5 w-5" /> Access Control
            </h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                  <Lock className="h-3 w-3" /> Staff Database PIN
                </Label>
                <div className="relative">
                  <Input 
                    type={showPin ? "text" : "password"}
                    value={staffPin}
                    onChange={(e) => setStaffPin(e.target.value)}
                    className="rounded-none border-2 font-bold h-12 pr-12"
                    placeholder="ENTER 4-8 DIGIT PIN"
                  />
                  <button 
                    onClick={() => setShowPin(!showPin)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-100"
                  >
                    {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-[8px] font-bold opacity-30 uppercase">This PIN is required to unlock personnel records on all terminals.</p>
              </div>
              
              <div className="flex items-center justify-between group pt-4">
                <div>
                  <p className="text-xs font-black uppercase">Admin MFA</p>
                  <p className="text-[10px] opacity-50">Require mobile confirmation</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="space-y-8 p-6 md:p-8 border-2">
            <h2 className="text-xl md:text-2xl font-black border-b pb-4 flex items-center gap-2">
              <Database className="h-5 w-5" /> Storage
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest">Backup Frequency</Label>
                <Select defaultValue="daily">
                  <SelectTrigger className="rounded-none border-2 h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Every Hour</SelectItem>
                    <SelectItem value="daily">Every 24 Hours</SelectItem>
                    <SelectItem value="weekly">Weekly Archive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="pt-4">
                <Button variant="outline" className="w-full rounded-none border-2 font-black uppercase text-[10px] h-10">
                  Wipe Local Cache
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
