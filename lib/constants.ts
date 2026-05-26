export const SITE = {
  name: "Cuota Cero",
  tagline: "Análisis estadístico deportivo y picks con razonamiento auditable.",
  url: "https://cuotacero.com",
  locale: "es-LA",
} as const;

/**
 * Link de afiliado a Stake. Centralizado para reemplazar en un solo lugar
 * cuando se apruebe el programa de afiliados. Hasta entonces, placeholder.
 */
export const STAKE_AFFILIATE_LINK =
  process.env.STAKE_AFFILIATE_LINK ?? "https://stake.com";

/** Ligas activas en el MVP. */
export const LEAGUES = {
  brasileirao: {
    slug: "brasileirao",
    name: "Brasileirão Série A",
    sport: "football",
  },
  nba: {
    slug: "nba",
    name: "NBA",
    sport: "basketball",
  },
} as const;
