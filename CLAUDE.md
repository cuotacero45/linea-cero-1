# CLAUDE.md — Contexto Maestro del Proyecto "Cuota Cero"

> Este archivo es la fuente de verdad del proyecto. Cualquier instancia de Claude Code (o dev humano) debe leerlo completo antes de escribir una sola línea de código. Contiene la visión, el stack, la arquitectura, el modelo de datos, las fases de construcción, las convenciones y las reglas no negociables.

---

## 1. QUÉ ESTAMOS CONSTRUYENDO

**Cuota Cero** es una plataforma web de **análisis estadístico deportivo y picks de apuestas**, en español, enfocada en audiencia de Latinoamérica.

El usuario llega a la plataforma para consultar datos profundos y predicciones (picks) antes de apostar. La plataforma **NO es una casa de apuestas** y **NO muestra/compara cuotas (odds) en tiempo real**. Es una capa de inteligencia: stats + contexto + picks con porcentaje de confianza + razonamiento.

**Modelo de negocio:** afiliación con **Stake**. Cada pick y cada página de partido tiene un CTA hacia Stake mediante un link de afiliado. Cuando un usuario se registra y deposita en Stake a través de ese link, el proyecto genera comisión (RevShare).

**Propuesta de valor / diferenciador:** la mayoría de la competencia hispana son tipsters de WhatsApp sin transparencia, o comparadores de odds genéricos. Cuota Cero ofrece **research auditable, estética profesional sobria, y track record público de aciertos**. Posicionamiento de referencia visual y editorial: *The Athletic* / *FiveThirtyEight* en español.

**Audiencia objetivo:** hombres 25-45, urbanos, con poder adquisitivo, que ya apuestan o piensan hacerlo, y buscan ventaja informacional. Tono: analista financiero, NO tipster eufórico.

---

## 2. PRINCIPIOS DE DISEÑO Y TONO (NO NEGOCIABLES)

- **Sobriedad = marketing.** Nada de estética de casino chillón, verde fosforescente, dólares, "GANA YA". La sobriedad premium es lo que diferencia y lo que mejor convierte en esta audiencia.
- **Nunca prometer ganancias.** Prohibido cualquier copy tipo "gana dinero garantizado", "pick seguro", "ganancia asegurada". Tanto Meta como el programa de afiliados de Stake lo penalizan, y mata la credibilidad.
- **Lenguaje de trader, no de apostador.** CTAs tipo "Operar este partido en Stake", "Aplicar este análisis", "Tomar posición". NUNCA "Empieza a ganar".
- **Mobile-first brutal.** 80%+ del tráfico de apuestas LATAM es móvil. Todo se diseña primero para móvil.
- **Transparencia radical.** El track record muestra aciertos Y fallos. Esa honestidad es el activo de marca.
- **Juego responsable visible** en el footer de todas las páginas, desde el primer deploy.

---

## 3. STACK TÉCNICO

| Capa | Tecnología | Notas |
|------|------------|-------|
| Framework | Next.js 15 (App Router) | Server Components donde se pueda |
| Lenguaje | TypeScript | Estricto |
| Estilos | Tailwind CSS + shadcn/ui | Componentes accesibles |
| Base de datos | Supabase (PostgreSQL) | Free tier al inicio |
| Datos deportivos | API-Sports (api-sports.io) | UNA sola API multideporte (fútbol + NBA) |
| Resumen de noticias / IA | Gemini API (Flash, free tier) | Para contexto de partidos |
| Generación de picks | Pipeline existente del dueño (Excel + Gemini + Claude) + Claude API | Ver sección 8 |
| Hosting / Deploy | Vercel | Deploy automático desde GitHub |
| Cron / Workers | Vercel Cron o GitHub Actions | Sincronización de datos programada |
| Email | Buttondown o Kit (free tier) | Newsletter |
| Analítica | Google Analytics 4 + Search Console | SEO tracking |

**Filosofía de costos:** arrancar a ~$1/mes (solo dominio). Todo lo demás en free tier. Subir de tier SOLO cuando el ingreso lo justifique, nunca antes. Ver sección 11.

---

## 4. ALCANCE DEL MVP

- **Ligas iniciales:** Brasileirão (fútbol) + NBA (basket). Nada más al inicio.
- **Idioma:** Español solamente. (Portugués = Fase 2.)
- **Razón de estas ligas:** Brasil es el mercado #1 de Stake en LATAM; NBA tiene data abundante y temporada activa.
- **Expansión posterior (no ahora):** NFL, Champions League, Libertadores, Premier League, LaLiga, portugués (pt-BR).

---

## 5. ESTRUCTURA DE RUTAS DEL SITIO

```
/                              Homepage = dashboard (picks del día + próximos partidos)
/partido/[liga]/[id]           PÁGINA CRÍTICA: detalle de partido con pick + stats + razonamiento
/liga/[nombre]                 Tabla, calendario, equipos en forma, tendencias
/equipo/[liga]/[equipo]        Forma reciente, stats, próximos partidos
/jugador/[id]                  (Fase 2) Stats individuales NBA/NFL
/picks                         SECCIÓN ESTRELLA: picks del día + track record auditable
/tendencias                    Insights automáticos (equipos calientes/fríos, patrones)
/analisis                      Blog editorial (artículos largos pre-partido)
/analisis/[slug]               Artículo individual
/mundial-2026                  Landing especial evergreen
/metodologia                   Cómo trabajamos (describe el pipeline como metodología editorial)
/sobre                         Sobre el proyecto
/partners                      Stake como partner oficial (donde vive el contexto del link)
/juego-responsable             Política obligatoria
/terminos                      Legal
/privacidad                    Legal
/contacto                      Form básico
```

**Importancia SEO:** cada partido es una página indexable (`/partido/[liga]/[id]`). Con multi-liga, esto genera miles de páginas long-tail (ej: "Flamengo vs Palmeiras predicción estadísticas"). Esta es la palanca de tráfico orgánico del año 2.

---

## 6. LA PÁGINA CRÍTICA: /partido/[liga]/[id]

Es donde se genera la conversión. Estructura (mobile-first, de arriba a abajo):

1. **Sticky top bar:** botón volver + CTA "APOSTAR EN STAKE ↗"
2. **Encabezado del partido:** equipos, escudos, liga, jornada, fecha/hora, estadio. (Si está en vivo: marcador y minuto.)
3. **PICK CUOTA CERO** (lo primero y más prominente): 1-3 picks recomendados, cada uno con tipo de apuesta, % de confianza y barra visual de confianza. CTA "Operar este partido en Stake".
4. **Razonamiento del análisis:** texto generado por el pipeline justificando los picks (forma, contexto, h2h, lesiones).
5. **Stats comparadas:** tabla lado a lado (posición, pts/partido, goles/encajados, xG/xGA, posesión, tiros, forma últimos 5).
6. **Head-to-head:** últimos 6 enfrentamientos con resultado y tendencia.
7. **Lineups probables:** formación y 11 inicial de cada equipo.
8. **Contexto reciente:** noticias/lesiones de las últimas 96h (del resumen Gemini).
9. **CTA final grande:** "Operar este partido en Stake". Nota: "Retiros en cripto · Operación inmediata".
10. **Sticky bottom (mobile):** CTA persistente "OPERAR ESTE PARTIDO EN STAKE".

**Reglas de la página:**
- El pick es el protagonista. Las stats lo sustentan, no al revés.
- NO mostrar comparación de odds entre casas. Solo Stake como destino.
- El % de confianza NUNCA es inventado: se deriva de base estadística + ajuste por contexto + convergencia de señales + volatilidad histórica (ver sección 8).

---

## 7. MODELO DE DATOS (SCHEMA SUPABASE / POSTGRESQL)

Schema base para el MVP. Claude Code debe crear estas tablas (ajustar tipos según convenga, pero respetar la estructura lógica).

```sql
-- LIGAS
CREATE TABLE leagues (
  id            SERIAL PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,          -- 'brasileirao', 'nba'
  name          TEXT NOT NULL,                 -- 'Brasileirão Série A'
  sport         TEXT NOT NULL,                 -- 'football' | 'basketball'
  country       TEXT,
  api_league_id INTEGER,                       -- id en API-Sports
  season        TEXT,                          -- '2026'
  active        BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- EQUIPOS
CREATE TABLE teams (
  id            SERIAL PRIMARY KEY,
  league_id     INTEGER REFERENCES leagues(id),
  slug          TEXT NOT NULL,                 -- 'flamengo'
  name          TEXT NOT NULL,
  short_name    TEXT,
  logo_url      TEXT,
  api_team_id   INTEGER,                       -- id en API-Sports
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (league_id, slug)
);

-- PARTIDOS
CREATE TABLE matches (
  id              SERIAL PRIMARY KEY,
  league_id       INTEGER REFERENCES leagues(id),
  api_match_id    INTEGER UNIQUE,              -- id en API-Sports
  home_team_id    INTEGER REFERENCES teams(id),
  away_team_id    INTEGER REFERENCES teams(id),
  kickoff         TIMESTAMPTZ NOT NULL,        -- siempre en UTC
  venue           TEXT,
  round           TEXT,                        -- 'Jornada 12'
  status          TEXT DEFAULT 'scheduled',    -- scheduled|live|finished
  home_score      INTEGER,
  away_score      INTEGER,
  analyzed        BOOLEAN DEFAULT FALSE,       -- ¿ya se generó pick?
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- STATS DE EQUIPO (snapshot por temporada/momento)
CREATE TABLE team_stats (
  id              SERIAL PRIMARY KEY,
  team_id         INTEGER REFERENCES teams(id),
  league_id       INTEGER REFERENCES leagues(id),
  matches_played  INTEGER,
  points_per_game NUMERIC,
  goals_for_avg   NUMERIC,                     -- o puntos en NBA
  goals_against_avg NUMERIC,
  xg_avg          NUMERIC,                     -- nullable (no todas las ligas)
  xga_avg         NUMERIC,
  possession_avg  NUMERIC,
  form_last5      TEXT,                        -- 'WWDLW'
  home_record     TEXT,                        -- 'W-D-L'
  away_record     TEXT,
  extra           JSONB,                       -- métricas específicas por deporte
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (team_id, league_id)
);

-- HEAD TO HEAD (cache de enfrentamientos)
CREATE TABLE head_to_head (
  id            SERIAL PRIMARY KEY,
  team_a_id     INTEGER REFERENCES teams(id),
  team_b_id     INTEGER REFERENCES teams(id),
  match_date    DATE,
  competition   TEXT,
  score         TEXT,                          -- '2-1'
  winner_id     INTEGER REFERENCES teams(id),  -- nullable (empate)
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- LINEUPS PROBABLES
CREATE TABLE lineups (
  id            SERIAL PRIMARY KEY,
  match_id      INTEGER REFERENCES matches(id),
  team_id       INTEGER REFERENCES teams(id),
  formation     TEXT,                          -- '4-3-3'
  players       JSONB,                         -- array de nombres/posiciones
  is_confirmed  BOOLEAN DEFAULT FALSE,
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- CONTEXTO / NOTICIAS (salida de Gemini)
CREATE TABLE match_context (
  id            SERIAL PRIMARY KEY,
  match_id      INTEGER REFERENCES matches(id),
  summary       TEXT,                          -- resumen narrativo 96h
  news_items    JSONB,                         -- [{texto, horas_atras, fuente}]
  generated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- PICKS (el corazón del producto)
CREATE TABLE picks (
  id              SERIAL PRIMARY KEY,
  match_id        INTEGER REFERENCES matches(id),
  pick_type       TEXT NOT NULL,               -- '1X2','double_chance','over_under','btts','handicap','player_prop'
  selection       TEXT NOT NULL,               -- 'Flamengo gana o empata','Over 2.5','Curry +25.5 pts'
  confidence      INTEGER NOT NULL,            -- 0-100
  reasoning       TEXT,                        -- razonamiento generado
  status          TEXT DEFAULT 'pending',      -- pending|won|lost|void
  result_checked  BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- TRACK RECORD AGREGADO (cache para mostrar % y ROI)
CREATE TABLE track_record (
  id              SERIAL PRIMARY KEY,
  period          TEXT,                        -- 'all_time','last_30d'
  league_slug     TEXT,                        -- nullable = todas
  total_picks     INTEGER,
  won             INTEGER,
  lost            INTEGER,
  void            INTEGER,
  hit_rate        NUMERIC,                     -- %
  simulated_roi   NUMERIC,                     -- %
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- SUSCRIPTORES NEWSLETTER
CREATE TABLE subscribers (
  id            SERIAL PRIMARY KEY,
  email         TEXT UNIQUE NOT NULL,
  source        TEXT,                          -- de qué página/campaña vino
  confirmed     BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ARTÍCULOS EDITORIALES (blog)
CREATE TABLE articles (
  id            SERIAL PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,
  title         TEXT NOT NULL,
  excerpt       TEXT,
  body_md       TEXT,                          -- contenido en Markdown
  category      TEXT,
  cover_url     TEXT,
  published     BOOLEAN DEFAULT FALSE,
  published_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
```

**Notas del schema:**
- Todas las fechas/horas se guardan en **UTC**. La conversión a hora local se hace en el frontend. (Ver sección 12.)
- El campo `extra JSONB` en `team_stats` permite guardar métricas específicas por deporte sin cambiar el schema.
- `api_*_id` mapea cada entidad a su ID en API-Sports para sincronización.

---

## 8. EL GENERADOR DE PICKS (VENTAJA COMPETITIVA)

El dueño (Rey) **ya tiene construido un pipeline** de research deportivo: extrae stats de equipos/jugadores en Excel, resume noticias con Gemini, y cruza datos con Claude/GPT para generar análisis. **NO reconstruir este pipeline desde cero — integrarlo.**

**Flujo del generador de pick (6-8 horas antes de cada partido):**

1. Scheduler detecta partido próximo (`matches.status = 'scheduled'` y kickoff dentro de ventana).
2. Worker extrae de Supabase: stats de ambos equipos (últimos ~20 partidos), h2h (últimos 10), forma local/visitante, stats de jugadores clave.
3. Gemini resume noticias de las últimas 96h: lesiones, rotaciones, declaraciones, contexto especial (clásico, copa).
4. Claude API cruza todo y genera: 1-3 picks por partido, % de confianza por pick, razonamiento estructurado, stats clave que lo justifican.
5. Output se guarda en `picks` y `match_context`; el partido se marca `analyzed = TRUE`; se publica en `/partido/[liga]/[id]`.
6. Post-partido: worker actualiza resultado, marca cada pick como `won`/`lost`/`void`, recalcula `track_record`.

**Cálculo del % de confianza (debe ser auditable, no inventado):**
- Base estadística (% histórico de la situación)
- Ajuste por contexto reciente (forma, lesiones)
- Convergencia entre señales (cuántas variables apuntan al mismo pick)
- Volatilidad histórica (consistencia del patrón)

**Optimización de costo de IA (importante al inicio):**
- Usar Gemini Flash (free tier) para resúmenes de noticias.
- Usar batch processing: agrupar los partidos del día en menos llamadas.
- Reservar el modelo de IA más caro solo para partidos grandes (clásicos, finales).
- Al inicio, el pipeline puede correrse semi-manual para los primeros 50-100 partidos seed (costo IA ~$0).

---

## 9. INTEGRACIÓN CON API-SPORTS

- **Una sola API** para todo (fútbol + NBA): `https://v3.football.api-sports.io` y el endpoint de basket correspondiente.
- API key va en variable de entorno `API_SPORTS_KEY` (nunca hardcodeada).
- **CACHEAR AGRESIVAMENTE.** Free tier = 100 requests/día. Traer datos una vez cada 6 horas y servir desde Supabase. NUNCA llamar la API en cada visita de usuario — eso quema la cuota en minutos.
- Workers de sincronización:
  - `sync_fixtures`: calendario de partidos, diario.
  - `sync_team_stats`: stats de equipos, cada 6 horas.
  - `sync_results`: resultados, cada 2 horas en días de partido.
  - `sync_lineups`: lineups probables, desde 1 hora antes del partido.

---

## 10. CTA Y MONETIZACIÓN (STAKE)

- El link de afiliado de Stake **todavía no existe** (se aplica al programa DESPUÉS de tener el sitio construido). Usar variable de entorno `STAKE_AFFILIATE_LINK` con placeholder hasta tenerlo.
- Centralizar el link en un solo lugar (constante/config) para reemplazarlo fácil en todo el sitio.
- Ubicaciones de CTA:
  - Sticky top bar: `Stake ↗`
  - Sticky bottom mobile: `OPERAR ESTE PARTIDO EN STAKE →`
  - Junto a cada pick: `Operar este partido en Stake →`
  - CTA final de página de partido: `Operar este partido en Stake →`
  - Homepage hero: `Conocer Stake →`
- Agregar parámetros UTM a los links para tracking por página/campaña.
- **Pago al afiliado en cripto (USDT/BTC).** Relevante para la sección /partners y para futura analítica, no para el código del sitio.

---

## 11. FILOSOFÍA DE COSTOS (ESCALAR SOLO CON INGRESO)

Stack ultra-barato para arrancar (~$1/mes = solo dominio). Subir de tier solo cuando se cumple el trigger:

| Trigger | Qué se sube | Costo extra |
|---------|-------------|-------------|
| Free tier de API-Sports se queda corto (más ligas/tráfico) | API-Sports Pro | +$25/mes |
| Generar picks manual quita mucho tiempo | Claude API automatizado (modelo barato + batch) | +$10-30/mes |
| Más de 100 suscriptores | Email tier pago | +$9/mes |
| Supabase free se queda corto | Supabase Pro o Hetzner VPS | +$8-25/mes |
| GitHub Actions/Vercel Cron no alcanza | Hetzner VPS dedicado | +$8/mes |

El costo crece DESPUÉS del ingreso, no antes. Esto elimina casi todo el riesgo financiero.

---

## 12. CONVENCIONES Y REGLAS TÉCNICAS

- **TypeScript estricto.** Tipar todo. Nada de `any` salvo casos justificados.
- **Variables de entorno** en `.env.local`. NUNCA commitear secretos. Confirmar que `.gitignore` excluye `.env*`.
- **Zona horaria:** toda fecha/hora en DB y backend en **UTC**. Conversión a hora local del usuario solo en frontend. Definir esto desde el inicio para evitar bugs.
- **Caché primero:** servir siempre desde Supabase; la API externa solo alimenta la DB vía workers programados.
- **ISR (Incremental Static Regeneration)** en páginas de partido/liga/equipo: revalidar cada 1-6 horas. No usar SSR caro innecesariamente.
- **SEO desde el día 1:** sitemap.xml dinámico, schema markup (SportsEvent, BreadcrumbList), Open Graph + Twitter Cards en cada página, meta descriptions únicas.
- **Accesibilidad y rendimiento:** target Lighthouse 90+. Imágenes optimizadas (next/image). Lazy loading.
- **Commits claros** en español o inglés, consistente. Ramas: `main` (producción) + feature branches.
- **Disclaimer legal + juego responsable** en el footer global desde el primer deploy.

---

## 13. ORDEN DE CONSTRUCCIÓN (SEGUIR ESTE ORDEN)

1. **Setup base:** proyecto Next.js + TypeScript + Tailwind + shadcn/ui. Conectar repo a Vercel. Primer deploy "hola mundo" online.
2. **Base de datos:** crear schema en Supabase (sección 7). Configurar cliente Supabase en el proyecto.
3. **Integración API-Sports:** worker `sync_fixtures` + `sync_team_stats` para Brasileirão. Poblar la DB.
4. **Página de partido** `/partido/[liga]/[id]`: la crítica. Renderizar datos reales desde Supabase.
5. **Generador de picks:** integrar pipeline existente (al inicio semi-manual / Gemini). Poblar tabla `picks`.
6. **Homepage** dashboard + navegación + layout global (header sticky, footer con legal).
7. **Páginas de liga y equipo.**
8. **Sección /picks** con track record auditable.
9. **Páginas estáticas:** metodología, sobre, partners, juego-responsable, términos, privacidad, contacto.
10. **SEO:** sitemap, schema markup, meta tags, Search Console, GA4.
11. **Pulido visual y mobile.** Lighthouse 90+.
12. **Pre-lanzamiento:** revisión completa. (Después de esto, el dueño aplica a Stake y verifica dominio en Meta.)

---

## 14. ESTÉTICA Y SISTEMA VISUAL

- **Paleta:** fondo oscuro (negro `#0A0A0A` / verde muy oscuro casi negro), acento dorado tenue (`#C9A227` aprox), texto blanco/blanco hueso. Evitar verdes fosforescentes, rojos agresivos, dorados chillones.
- **Tipografía:** serif elegante para títulos (Playfair Display o similar), sans-serif limpia para cuerpo (Inter o Söhne).
- **Componentes:** cards con bordes sutiles, mucho espacio en blanco (negro), barras de confianza minimalistas, tablas legibles.
- **Sin:** signos de exclamación en copy, lenguaje hyped, imágenes stock cliché (pelotas genéricas, fajos de billetes).
- **Mobile-first:** diseñar primero para ~380px de ancho, luego escalar.

---

## 15. FASES POSTERIORES (NO CONSTRUIR AÚN, SOLO CONTEXTO)

- **Fase 2:** NFL, Champions League, Libertadores, Premier, LaLiga. Contenido en portugués (pt-BR) para Brasil.
- **Fase 2:** páginas de jugador con props individuales.
- **Fase 2:** automatización total del pipeline de picks (sin intervención manual).
- **Fase 2:** distribución automática (newsletter + Telegram + X vía webhooks).
- **Fase 3:** versión local de Stake con PIX para Brasil; posible diversificación a más programas de afiliados; potencial venta del activo (sitios de este tipo se valúan a múltiplos altos de MRR).

---

## 16. COSAS QUE NO HAY QUE OLVIDAR (CHECKLIST DE TRAMPAS COMUNES)

- [ ] `.gitignore` excluye `.env*` ANTES del primer commit.
- [ ] Caché agresivo: nunca llamar API-Sports en cada request de usuario.
- [ ] Zona horaria UTC en DB; conversión solo en frontend.
- [ ] Disclaimer de juego responsable en footer desde el día 1.
- [ ] Link de Stake centralizado en una sola constante/env var.
- [ ] Verificación de dominio en Meta (registro TXT en DNS) — pendiente para fase de ads.
- [ ] Backup de todas las credenciales en gestor seguro (Bitwarden o similar).
- [ ] Rate limits del free tier respetados en el diseño de workers.
- [ ] Mobile-first probado en dispositivo real, no solo en desktop.

---

## 17. VARIABLES DE ENTORNO REQUERIDAS

Crear `.env.local` (y configurar las mismas en Vercel). NUNCA commitear.

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_KEY=
SUPABASE_DB_PASSWORD=

# Datos deportivos
API_SPORTS_KEY=

# IA
GEMINI_API_KEY=
ANTHROPIC_API_KEY=          # opcional al inicio (picks semi-manuales)

# Monetización
STAKE_AFFILIATE_LINK=https://placeholder-reemplazar-tras-aprobacion

# Analítica (cuando aplique)
NEXT_PUBLIC_GA_ID=
```

---

## 18. RESUMEN PARA QUIEN LEE ESTO POR PRIMERA VEZ

Estás construyendo una plataforma de **picks deportivos con research auditable** en español, monetizada por afiliación con Stake. Empezás con **Brasileirão + NBA**, en **español**, con un **stack ultra-barato** (free tiers + dominio), priorizando **mobile**, **estética sobria premium**, y **transparencia de track record**. La página de partido es el corazón del producto y la sección /picks es el gancho de retorno. El pipeline de research del dueño ya existe: **se integra, no se reconstruye**. Escalás costos solo cuando el ingreso lo paga. Seguí el orden de construcción de la sección 13 y respetá las reglas no negociables de la sección 2.
