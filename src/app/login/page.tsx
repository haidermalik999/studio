
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, Loader2, RefreshCcw } from "lucide-react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [captcha, setCaptcha] = useState({ q: "", a: 0 });
  const [userAnswer, setUserAnswer] = useState("");
  const [credentials, setCredentials] = useState({ user: "", pass: "" });
  
  const router = useRouter();
  const { toast } = useToast();

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setCaptcha({ q: `${num1} + ${num2}`, a: num1 + num2 });
    setUserAnswer("");
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (parseInt(userAnswer) !== captcha.a) {
      toast({
        variant: "destructive",
        title: "AUTH_FAILURE",
        description: "Captcha verification failed. Try again.",
      });
      generateCaptcha();
      return;
    }

    setLoading(true);
    
    // Terminal Simulation
    setTimeout(() => {
      setLoading(false);
      // Hardcoded for MVP terminal access
      if (credentials.user === "admin" && credentials.pass === "thq123") {
        localStorage.setItem("isLoggedIn", "true");
        toast({
          title: "ACCESS_GRANTED",
          description: "Terminal established. Welcome, Operator.",
        });
        router.push("/");
      } else {
        toast({
          variant: "destructive",
          title: "ACCESS_DENIED",
          description: "Invalid credentials detected.",
        });
        generateCaptcha();
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in-95 duration-300">
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-4 border-4 bg-foreground text-background mb-4">
            <ShieldCheck className="h-12 w-12" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none">Terminal</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 italic">Secure Access / PK-712</p>
        </header>

        <form onSubmit={handleLogin} className="space-y-6 border-4 p-8 bg-card shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest">Operator ID</Label>
            <Input 
              required
              value={credentials.user}
              onChange={(e) => setCredentials({...credentials, user: e.target.value})}
              placeholder="ADMIN_ID" 
              className="rounded-none border-2 font-bold h-12 uppercase"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest">Security Token</Label>
            <Input 
              required
              type="password"
              value={credentials.pass}
              onChange={(e) => setCredentials({...credentials, pass: e.target.value})}
              placeholder="••••••••" 
              className="rounded-none border-2 font-bold h-12"
            />
          </div>

          <div className="space-y-2 border-2 p-4 bg-secondary/20">
            <Label className="text-[10px] font-black uppercase tracking-widest flex justify-between">
              Human Verification
              <button type="button" onClick={generateCaptcha} className="hover:rotate-180 transition-transform">
                <RefreshCcw className="h-3 w-3" />
              </button>
            </Label>
            <div className="flex items-center gap-4 mt-2">
              <span className="font-black text-xl italic opacity-50 select-none">{captcha.q} = </span>
              <Input 
                required
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="?" 
                className="rounded-none border-2 font-bold h-10 w-20 text-center"
              />
            </div>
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
          <p className="text-[8px] font-bold uppercase opacity-20">System ID: THQ-SILLANWALI / Root Access Only</p>
        </footer>
      </div>
    </div>
  );
}
