import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stakeUrl } from "@/lib/stake";
import { SITE } from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-lg tracking-tight">
            {SITE.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <Link href="/picks" className="hover:text-foreground transition-colors">
            Picks
          </Link>
          <Link href="/tendencias" className="hover:text-foreground transition-colors">
            Tendencias
          </Link>
          <Link href="/analisis" className="hover:text-foreground transition-colors">
            Análisis
          </Link>
          <Link href="/metodologia" className="hover:text-foreground transition-colors">
            Metodología
          </Link>
        </nav>

        <a
          href={stakeUrl("header")}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center gap-1 rounded-md border border-gold/40 px-3 py-1.5 text-xs font-medium text-gold transition-colors hover:bg-gold/10"
        >
          Stake
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}
