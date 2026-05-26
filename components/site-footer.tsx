import Link from "next/link";
import { SITE } from "@/lib/constants";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="container py-10 text-sm text-muted-foreground">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-serif text-base text-foreground">{SITE.name}</p>
            <p className="mt-2 max-w-md text-xs leading-relaxed">
              {SITE.tagline} No somos una casa de apuestas. No mostramos cuotas
              en tiempo real. Publicamos research con razonamiento auditable.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-foreground">
              Producto
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/picks" className="hover:text-foreground">Picks</Link></li>
              <li><Link href="/tendencias" className="hover:text-foreground">Tendencias</Link></li>
              <li><Link href="/analisis" className="hover:text-foreground">Análisis</Link></li>
              <li><Link href="/metodologia" className="hover:text-foreground">Metodología</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-foreground">
              Información
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/sobre" className="hover:text-foreground">Sobre</Link></li>
              <li><Link href="/partners" className="hover:text-foreground">Partners</Link></li>
              <li><Link href="/contacto" className="hover:text-foreground">Contacto</Link></li>
              <li><Link href="/terminos" className="hover:text-foreground">Términos</Link></li>
              <li><Link href="/privacidad" className="hover:text-foreground">Privacidad</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border/40 pt-6">
          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Juego responsable.</strong>{" "}
            Apostar implica riesgo de pérdida de capital. Solo para mayores de 18
            años. Si sentís que el juego es un problema, buscá ayuda profesional.{" "}
            <Link href="/juego-responsable" className="underline underline-offset-2 hover:text-foreground">
              Conocé más sobre juego responsable
            </Link>.
          </p>
          <p className="mt-4 text-xs text-muted-foreground/70">
            © {year} {SITE.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
