# Cuota Cero

Plataforma de análisis estadístico deportivo y picks con razonamiento auditable, en español. Brasileirão + NBA en el MVP.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript estricto
- Tailwind CSS + shadcn/ui
- Supabase (PostgreSQL)
- API-Sports (datos deportivos)
- Gemini + Claude API (pipeline de picks)
- Deploy en Vercel

## Setup local

```bash
npm install
cp .env.example .env.local   # completar valores
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Documentación

La fuente de verdad del proyecto está en [`CLAUDE.md`](./CLAUDE.md): visión,
modelo de datos, principios de diseño, orden de construcción, reglas no
negociables.

## Comandos

| Comando | Acción |
|---------|--------|
| `npm run dev` | Server de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Server de producción |
| `npm run lint` | ESLint |
| `npm run typecheck` | Type-check con TypeScript |
