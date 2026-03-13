"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { 
  Bold, Italic, Underline, List, ListOrdered, 
  AlignLeft, AlignCenter, AlignRight, Link, Image, 
  FileDown, FileUp, Hash, Quote 
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function EditorPage() {
  const [content, setContent] = useState("");
  const { toast } = useToast();

  const toolbarGroups = [
    [
      { icon: Bold, label: "Bold" },
      { icon: Italic, label: "Italic" },
      { icon: Underline, label: "Underline" },
    ],
    [
      { icon: List, label: "Bullet" },
      { icon: ListOrdered, label: "Numbered" },
    ],
    [
      { icon: AlignLeft, label: "Left" },
      { icon: AlignCenter, label: "Center" },
      { icon: AlignRight, label: "Right" },
    ],
    [
      { icon: Quote, label: "Quote" },
      { icon: Hash, label: "Heading" },
      { icon: Link, label: "Link" },
    ]
  ];

  const handleImport = () => {
    toast({
      title: "Importing Document",
      description: "Selecting file from system...",
    });
  };

  const handleExport = () => {
    toast({
      title: "Document Exported",
      description: "File saved as DOCX successfully.",
    });
  };

  return (
    <AppShell>
      <div className="space-y-6 md:space-y-12 h-full flex flex-col animate-in fade-in duration-500">
        <header className="border-b pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl md:text-8xl font-black leading-none">Editor</h1>
            <p className="text-muted-foreground mt-4 text-base md:text-xl lowercase italic">Rich Text / Professional Drafting</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleImport} className="rounded-none border-2 font-black uppercase text-[10px]">
              <FileUp className="h-3 w-3 mr-2" /> Import
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport} className="rounded-none border-2 font-black uppercase text-[10px]">
              <FileDown className="h-3 w-3 mr-2" /> Export
            </Button>
          </div>
        </header>

        <div className="flex-1 flex flex-col border-2">
          {/* Toolbar */}
          <div className="border-b p-2 flex flex-wrap gap-4 bg-secondary/30">
            {toolbarGroups.map((group, i) => (
              <div key={i} className="flex gap-1 border-r last:border-0 pr-4 last:pr-0">
                {group.map((tool) => (
                  <Button 
                    key={tool.label} 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 hover:bg-foreground hover:text-background rounded-none"
                    title={tool.label}
                  >
                    <tool.icon className="h-4 w-4" />
                  </Button>
                ))}
              </div>
            ))}
          </div>

          {/* Canvas */}
          <div className="flex-1 p-8 bg-background relative overflow-hidden">
            <textarea 
              className="w-full h-full bg-transparent resize-none outline-none font-body text-base md:text-lg leading-relaxed placeholder:opacity-20"
              placeholder="START TYPING YOUR DOCUMENT HERE..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          {/* Status Bar */}
          <div className="border-t p-2 flex justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-40">
            <span>Words: {content.split(/\s+/).filter(Boolean).length}</span>
            <span>Autosaved: Just now</span>
            <span>UTF-8 / Liquid Mode</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}