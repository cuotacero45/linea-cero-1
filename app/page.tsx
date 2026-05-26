import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stakeUrl } from "@/lib/stake";

export default function HomePage() {
  return (
    <div className="container py-16 md:py-24">
      <section className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">
          Brasileirão · NBA
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
          Research deportivo con razonamiento auditable.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Picks con porcentaje de confianza, stats comparadas y contexto reciente.
          Sin promesas, sin hype. Cada análisis se verifica contra el resultado.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/picks"
            className="inline-flex items-center justify-center rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Ver picks del día
          </Link>
          <a
            href={stakeUrl("home_hero")}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-gold/40 px-5 py-3 text-sm font-medium text-gold transition-colors hover:bg-gold/10"
          >
            Conocer Stake
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-10 text-xs text-muted-foreground/70">
          Plataforma en construcción. Próximos hitos: integración API-Sports,
          primeros picks publicados y track record auditable.
        </p>
      </section>
    </div>
  );
}
