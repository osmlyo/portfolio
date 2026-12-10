import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";

export default function DevUiPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const swatches = [
    { name: "bg", cls: "bg-bg" },
    { name: "surface", cls: "bg-surface" },
    { name: "surface-elevated", cls: "bg-surface-elevated" },
    { name: "accent", cls: "bg-accent" },
    { name: "clay", cls: "bg-clay" },
    { name: "border", cls: "bg-border" },
  ];

  return (
    <main className="mx-auto max-w-[1344px] space-y-12 px-6 py-16">
      <div>
        <Badge variant="accent">DEV ONLY · /dev/ui</Badge>
        <h1 className="text-h1 mt-3 font-display font-extrabold text-fg">
          The Living Vertex — Design System Gallery
        </h1>
      </div>

      <section className="space-y-4">
        <h2 className="text-h2 font-display font-bold">OKLCH Color Tokens</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <Card key={s.name}>
              <div className={`h-20 rounded-t-xl border-b border-border ${s.cls}`} />
              <CardContent className="p-3 font-mono text-xs text-fg-muted">
                --{s.name}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-h2 font-display font-bold">Buttons & Badges</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="glass">Glass</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default">Default</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="clay">Clay</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </section>

      <section className="max-w-md space-y-4">
        <h2 className="text-h2 font-display font-bold">Form Controls</h2>
        <Input placeholder="Input field" />
        <Textarea placeholder="Textarea field" />
      </section>
    </main>
  );
}
