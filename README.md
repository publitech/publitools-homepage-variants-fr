# PubliTools homepage variants FR

Nouveau projet Astro pour comparer 3 variantes de homepage PubliTools France.

## Stack

- Astro statique
- Astro Content Collections (`src/content/variants/*.json`)
- Sveltia CMS (`/admin/`)
- GSAP pour micro-animations hero

## Routes

- `/` : index comparatif
- `/fr/homepage-a-chantier-publicite/` : Variante A — Chantier → publicité
- `/fr/homepage-b-ia-marketing-batiment/` : Variante B — IA marketing bâtiment
- `/fr/homepage-c-1-clic-avis-google/` : Variante C — 1 clic + avis Google

## Assets

Assets intégrés depuis R2, selon le manifest Léa :

- Manifest local source : `/tmp/lea-homepage-assets-r2-manifest.md`
- Base R2 : `https://pub-5e559559ce914c5990f858683a782702.r2.dev/assets/website/homepage/fr/2026-06-01/`
- Manifest R2 : `https://pub-5e559559ce914c5990f858683a782702.r2.dev/rendus/website/homepage/fr/2026-06-01/lea-homepage-assets-r2-manifest.md`

Les URLs utilisées sont centralisées dans `src/data/assets.ts`.

## Développement

```bash
npm install
npm run dev
npm run build
```

## Sveltia CMS

Configuration : `public/admin/config.yml`

À modifier après création du repo GitHub :

```yaml
backend:
  name: github
  repo: OWNER/publitools-homepage-variants-fr
  branch: main
```

## Garde-fous copy intégrés

- Pas de promesse commerciale présentée comme certaine.
- Pas de promesse de classement Google.
- L’essai affiche clairement : carte bancaire requise.
- Pas de fake dashboard analytics.
- Publication / programmation cadrée sur Google Business, Facebook, Instagram, LinkedIn.
- Avis Google par SMS présenté comme mécanisme d’aide, pas garantie d’avis.

## QA demandée

- `npm install`
- `npm run build`
- contrôle responsive sans overflow horizontal à 320, 375, 390, 768, 1024, 1440 px
- vérification GET assets R2 critiques
- scan claims interdits
