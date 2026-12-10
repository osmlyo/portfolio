import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GlobalNotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-5 px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">404</p>
      <h1 className="text-h1 font-display font-extrabold text-fg">
        Vertex Not Found
      </h1>
      <p className="max-w-md text-sm text-fg-muted">
        The coordinate you requested does not exist in this scene.
      </p>
      <Button asChild>
        <Link href="/en">Return to Atelier</Link>
      </Button>
    </main>
  );
}
