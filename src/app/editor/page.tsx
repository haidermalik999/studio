import { AppShell } from "@/components/layout/app-shell";

export default function EditorPage() {
  return (
    <AppShell>
      <div className="space-y-12 h-full flex flex-col">
        <header className="border-b pb-8">
          <h1 className="text-6xl md:text-8xl font-black leading-none">Editor</h1>
          <p className="text-muted-foreground mt-4 text-xl lowercase italic">Word Processing / Mobile Optimized</p>
        </header>
        <div className="flex-1 border p-8 bg-secondary/20">
          <textarea 
            className="w-full h-full bg-transparent resize-none outline-none font-mono text-sm leading-relaxed"
            placeholder="TYPE HERE..."
          />
        </div>
      </div>
    </AppShell>
  );
}