
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulating login for MVP - in a real app, use Firebase Auth SDK
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "ACCESS GRANTED",
        description: "Welcome to MediRoster Secure Terminal.",
      });
      router.push("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in-95 duration-300">
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-4 border-4 bg-foreground text-background mb-4">
            <ShieldCheck className="h-12 w-12" />
          </div>
          <h1 className="text-6xl font-black uppercase tracking-tighter leading-none">Terminal</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 italic">Secure Access / THQ Sillanwali</p>
        </header>

        <form onSubmit={handleLogin} className="space-y-6 border-4 p-8 bg-card shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest">Operator ID</Label>
            <Input 
              required
              type="text" 
              placeholder="ADMIN_USERNAME" 
              className="rounded-none border-2 font-bold h-12"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest">Security Token</Label>
            <Input 
              required
              type="password" 
              placeholder="••••••••" 
              className="rounded-none border-2 font-bold h-12"
            />
          </div>
          <Button 
            type="submit" 
            disabled={loading}
            className="w-full h-14 rounded-none font-black uppercase text-xs tracking-[0.2em] group relative overflow-hidden"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              "Authenticate"
            )}
          </Button>
        </form>

        <footer className="text-center">
          <p className="text-[8px] font-bold uppercase opacity-20">System ID: 0xFF9210 / Location: PK-712</p>
        </footer>
      </div>
    </div>
  );
}
