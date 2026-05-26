import { STAKE_AFFILIATE_LINK } from "@/lib/constants";

type StakeLinkSource =
  | "home_hero"
  | "header"
  | "footer"
  | "match_pick"
  | "match_cta_final"
  | "match_sticky_bottom"
  | "partners"
  | "picks_list";

/**
 * Construye el link de afiliado a Stake con UTM por ubicación.
 * El parámetro `source` permite atribuir conversiones a cada CTA del sitio.
 */
export function stakeUrl(source: StakeLinkSource, extra?: Record<string, string>) {
  const url = new URL(STAKE_AFFILIATE_LINK);
  url.searchParams.set("utm_source", "cuotacero");
  url.searchParams.set("utm_medium", "affiliate");
  url.searchParams.set("utm_campaign", source);
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      url.searchParams.set(k, v);
    }
  }
  return url.toString();
}
