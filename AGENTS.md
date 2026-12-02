# admin-panel — AGENTS.md

UI Next.js du dashboard (prod image registry + mode `docker-compose.dev.yml`).

**Règle** : toute modif ici → entrée datée ci-dessous (et index racine si feature majeure). Voir `../AGENTS.md`.

---

## Journal

### 2026-10-16 — Cartes mobile 50 % (VPS stats + WP dashboard)
- **Agent** : `b817ba01-c8d0-4304-bd9a-88eb93346ee0`
- **Quoi** : grilles en `grid-cols-2` dès le mobile (gauges / chips Docker ; mini-stats WP).
- **Fichiers** : `components/vps/VpsStatsPage.jsx`, `components/wordpress/WordPressDashboard.jsx`

### 2026-10-16 — Indicateur Dev header : visible seulement si actif
- **Agent** : `b817ba01-c8d0-4304-bd9a-88eb93346ee0`
- **Quoi** : en prod, « Dev » + point vert uniquement si `admin-panel-dev` tourne ; sinon rien (plus de point gris / loader).
- **Fichiers** : `components/panel-dev-indicator.jsx`

### 2026-10-16 — Sidebar mobile : fond Aura opaque
- **Agent** : `b817ba01-c8d0-4304-bd9a-88eb93346ee0`
- **Quoi** : Sheet mobile opaque avec Aura borné au panneau (`app-aura-bg-contained`, pas `fixed` viewport) ; largeur forcée `18rem` (comme avant) pour laisser voir le contenu derrière l’overlay.
- **Fichiers** : `components/ui/sidebar.jsx`, `components/app-aura-bg.jsx`, `app/globals.css`

### 2026-08 — Sidebar : sous-menus au clic (plus au survol)
- **Agent** : `8cd1cb82-15b1-4c84-9d09-655b0ca7744c`
- **Quoi** : trigger d’ouverture des sous-menus passé du hover au clic ; comportement d’exclusivité (un seul ouvert) conservé.
- **Fichiers** : `components/app-sidebar.jsx` (et/ou nav associée)

### 2026-08 — Boutons refresh / toasts
- **Agent** : `b817ba01-c8d0-4304-bd9a-88eb93346ee0`
- **Quoi** : refresh icon-only, couleurs alignées badges monitoring ; toast succès vert clair/foncé après actualisation.
- **Fichiers** : `components/refresh-button` (ou équivalent), usages + sonner

### 2026-08 — WordPress UI
- **Agent** : `b817ba01-…`
- **Quoi** : dashboard WP refactor ; extensions multisite (défaut = updates) ; badge Pro + bouton update désactivé ; sites WP avec latence (comme Monitoring) ; suppression page Accès.
- **Fichiers** : `components/wordpress/*`, `app/wordpress/*`

### 2026-08 — Monitoring / alertes
- **Agent** : `b817ba01-…`
- **Quoi** : page Alertes ; favicons sites ; option « monitorer la vitesse » + seuil réglages ; cache SWR mobile ajusté.
- **Fichiers** : `components/monitoring/*`, `components/agence/SitesPage.jsx`, `app/settings/page.jsx`, hooks SWR

### 2026-08/09 — SeaweedFS + Apps + home cards
- **Agent** : `b817ba01-…`
- **Quoi** : page SeaweedFS ; bucket perso ; liens filer ; page Apps (CRUD, images `public/apps`) ; cartes home SeaweedFS / Fail2Ban.
- **Fichiers** : `components/seaweedfs/*`, `app/vps/apps/*`, `components/home/*`, `components/ui/attachment.jsx`

### 2026-08 — Page Système
- **Agent** : `b817ba01-…`
- **Quoi** : `/vps/systeme` (hostname, kernel, CPU, infos hôte) ; cartes retirées de la home.
- **Fichiers** : `components/systeme/*`, `app/vps/systeme/*`

### 2026-09 — Panel-dev indicator + réglages
- **Agent** : `b817ba01-…`
- **Quoi** : indicateur header (prod) + carte Réglages start/stop ; constante hors `"use server"`.
- **Fichiers** : `panel-dev-indicator.jsx`, `panel-dev-settings-card.jsx`, `app/actions/panel-dev.js`, `lib/panel-dev.js`

### 2026-09 — VPS Stats refactor
- **Agent** : `b817ba01-…`
- **Quoi** : SemiGauges, historique combiné CPU/RAM/Disque, process bars, chips Docker storage ; ménage composants inutilisés.
- **Fichiers** : `components/vps/VpsStatsPage.jsx`, suppressions divers `components/*`

### 2026-09-02 — Docker Volumes
- **Agent** : `b817ba01-…`
- **Quoi** : `/docker/volumes` ; sidebar après Images ; KPI, détail conteneurs, bind mounts, prune.
- **Fichiers** : `components/docker/VolumesPage.jsx`, `app/docker/volumes/page.jsx`, `app/actions/docker.js`, `components/app-sidebar.jsx`, `DockerHeader.jsx`

### 2026-09-08 — Monitoring > Activité
- **Agent** : `b817ba01-…`
- **Quoi** : journal actions ; badge source daemon (docker events) ; filtres / pagination.
- **Fichiers** : `components/monitoring/ActivityPage.jsx`, `app/monitoring/activite/page.jsx`, `app/actions/activity.js`, `app-sidebar.jsx`, breadcrumbs

### 2026-09-09 — Fond Aura Glass Moonstone
- **Agent** : `b817ba01-…`
- **Quoi** : calques fixes Aura derrière l’app ; `app-bg` transparent.
- **Fichiers** : `components/app-aura-bg.jsx`, `app/globals.css`, `app/layout.jsx`

### 2026-09-23 — Retrait UI deploy Git / runner
- **Agent** : `b817ba01-…`
- **Quoi** : suppression `/deploy/git`, `DeployPage.jsx` ; `/deploy` = registry redeploy seul ; actions deploy allégées.
- **Fichiers** : `app/actions/deploy.js`, `app/deploy/*`, `components/deploy/*`

### 2026-11-13 — SeaweedFS : libellés instance mixte + bucket WordPress
- **Agent** : session courante
- **Quoi** : page `/seaweedfs` : sous-titre reflétant le mixte VPS (public + privé), message de non-configuration incluant `STORAGE_WORDPRESS`, et libellé « Buckets : » pour une instance contenant à la fois des buckets publics et privés (évite « Buckets privés : public, wordpress »).
- **Fichiers** : `components/seaweedfs/SeaweedfsPage.jsx`

### 2026-11-13 — SeaweedFS : sous-titre neutre
- **Agent** : session courante
- **Quoi** : remplacement du sous-titre statique par un libellé générique (`Surveillance des buckets SeaweedFS par instance`) afin de rester valide quel que soit le statut public/privé du bucket `wordpress`.
- **Fichiers** : `components/seaweedfs/SeaweedfsPage.jsx`

### 2026-11-24 — Carte « Connectés » (sessions WP multisite)
- **Agent** : session courante
- **Quoi** : action serveur `wordpressConnexions()` (GET `/api/wordpress/connexions`) + composant `ConnexionsCard` à deux variantes — compacte sur l'accueil (compteur + 3 dernières sessions, lien vers le dashboard WP) et détaillée sur le tableau de bord WP (liste des sessions avec site + date de connexion, super-admins, administrateurs, bandeau `sessions_error`) — plus une mini-stat « Connectés ». Clé SWR partagée `wordpress-connexions` entre accueil et dashboard. Grille accueil desktop passée en `2xl:grid-cols-7`, grille stats WP en `lg:grid-cols-5`.
- **Fichiers** : `app/actions/wordpress.js`, `components/wordpress/ConnexionsCard.jsx`, `components/wordpress/WordPressDashboard.jsx`, `app/(home)/page.jsx`

### 2026-11-28 — Refonte UI Watermelon (registry `@watermelon`, dark-only, verts sémantiques harmonisés)
- **Agent** : session courante
- **Quoi** :
  - Registry `@watermelon` déclarée dans `components.json` (`https://registry.watermelon.sh/r/{name}.json`) ; composants vendored dans `components/watermelon/` (49 fichiers) via `npx shadcn@latest add` (JSON patchés pour cibler `components/watermelon/`, `components/ui/` jamais écrasé ; jamais de `sidebar`/`macos-sidebar`/`chart`/`gauge`/dashboards watermelon). Dépendances ajoutées : `motion`, `radix-ui` + sous-packages, `react-use-measure`, `@hugeicons/react`, `iconsax-react`.
  - Règle de thème : variantes `-base` privilégiées ; **aucun vert fixe** (`#22c55e`, `emerald-*`, `green-*`, `lime-*`) dans `components/watermelon/` — contrôle : `grep -rnE "22c55e|emerald-[0-9]|green-[0-9]|lime-" components/watermelon/` → 0 résultat (seul `green` restant = id de palette dans `edit-badge.tsx`, mappé vers `bg-status-ok`).
  - Dark-only : `@custom-variant dark (&)` (`app/globals.css:7`) rend **toutes** les variantes `dark:` actives sans classe `.dark` sur `html` — vérifié dans le CSS compilé du dev server : 51 utilitaires `dark:` en sélecteurs autonomes (ex. `.dark\:bg-input\/30 { … }` sans ancêtre `.dark`). Tokens gelés inchangés (`--primary`, `--accent`, `--chart-1..5`, `--sidebar-*`, Aura).
  - Nouveaux tokens sémantiques de statut dans `app/globals.css` (valeurs = seuils de la jauge gelée `semi-gauge.jsx`) : `--status-ok: #22c55e`, `--status-warning: #f59e0b`, `--status-critical: #ef4444` + mapping `@theme inline --color-status-*`. Les verts sémantiques des composants métier (hors écrans charts gelés) remplacés par `*-status-ok`.
  - `prefers-reduced-motion` : `components/watermelon/motion-global.ts` (`MotionGlobalConfig.skipAnimations` si reduce), importé par les composants animés ; `ShimmerButton` en `motion-safe:` uniquement.
  - **Primitives migrées en live vers Watermelon** (correction revue tech-lead 2026-11-28, paquets étapes 3-4 du plan ; `data-slot`/signatures/exports conservés) :
    - `ui/table.tsx`, `ui/badge.jsx`, `ui/input.jsx`, `ui/label.jsx`, `ui/textarea.jsx`, `ui/select.jsx`, `ui/switch.jsx` → re-exports de `@/components/watermelon/*` (radix pour select/switch/label ; mêmes noms d'exports et `data-slot`) ;
    - `ui/card.jsx` → wrappers autour de `watermelon/card` + surcouche de densité compacte du panel (classes passées après, donc prioritaires via tailwind-merge) ; API `size` / `data-size` conservée pour les ~90 composants métier ;
    - fix dans `watermelon/select.tsx` : `SelectPrimitive.Icon` passait `render=` (API base-ui) à un composant radix → corrigé en `asChild` ;
    - `ui/button.jsx` garde sa variante base-ui (variants/sizes métier `icon-xs..icon-lg` + `render=` requis par les zones gelées) avec `ShimmerButton` en export séparé (pilote : CTA « Déployer » de `components/deploy/RegistryDeployPage.jsx`) ;
    - `ui/status-card.jsx` reste un composite maison adossé au Card watermelon (pas d'équivalent `status-card` dans la registry watermelon).
  - **Déviation retenue et documentée (paquet étape 5 « overlays & nav secondaire »)** : `dialog`, `alert-dialog`, `dropdown-menu`, `popover`, `tooltip`, `breadcrumb`, `avatar`, `sonner`, `sheet`, `collapsible` restent en `@base-ui/react` maison — les zones gelées (`nav-*.jsx`, `app-sidebar.jsx`, `app-breadcrumbs.jsx`, `ui/sidebar.jsx`) exigent l'API `render=` de base-ui ; les équivalents watermelon (radix + motion) restent vendored non importés dans `components/watermelon/`.
  - **Nettoyage (correction revue)** : `components/watermelon/shimmer-button.tsx` supprimé (doublon de nom — l'unique implémentation live de `ShimmerButton` est dans `ui/button.jsx`) ; `components/watermelon/file-upload.tsx` marqué « VENDORED — non utilisé » en tête de fichier, exemples démo Cloudinary remplacés par des placeholders (plus aucune référence `NEXT_PUBLIC_CLOUDINARY_*`, plus de `process.env.X!` dans les exemples).
  - Zones gelées respectées : layout/sidebar/nav/breadcrumbs/header-actions, charts (`ui/chart.tsx`, `semi-gauge.jsx`, VpsStatsPage, SiteLatencyHistory, nas, docker/stats, VpsStatsHomeCards, SitesPage), fond Aura, valeurs des tokens existants.
  - **Pilote animé (2026-11-28)** : composant choisi = **`BudgetCard`** (`components/watermelon/budget-card.tsx`, variante `-base` : barre de progression animée `bg-primary` ambre `oklch(0.79 0.16 78.93)` + bouton modal `bg-primary`, aucun vert — `grep -nE "22c55e|emerald-[0-9]|green-[0-9]|lime-"` → 0 résultat ; `prefers-reduced-motion` via `import "./motion-global"` conservé, directive `'use client'` déplacée en ligne 1 du fichier car Next exige qu'elle précède tout import). Branché sur **`components/deploy/RegistryDeployPage.jsx`** (import + bloc pilote isolé « Pilote animé Watermelon — BudgetCard » sous la carte des sites, page **`/deploy`**, props : mois « Novembre », breakdown en `var(--primary)` / `var(--chart-2)` / `var(--chart-3)`). **Preuve dev server** `admin-panel-dev` (http://172.18.0.30:3010, hot-reload) : `GET /deploy` → **HTTP 200**, `✓ Compiled` sans erreur dans `docker logs admin-panel-dev`, composant rendu dans le HTML SSR (`Pilote animé Watermelon`, `Monthly Budget`, `Novembre`, barre `bg-primary h-full`) ; `GET /` → HTTP 200 (non régressé). Un 500 initial sur `/deploy` était dû à `'use client'` placé après `import "./motion-global"` dans `budget-card.tsx` — corrigé, plus aucune erreur ensuite.
- **Fichiers** : `components.json`, `package.json`, `package-lock.json`, `tsconfig.json`, `app/globals.css`, `components/watermelon/*` (49 fichiers), `components/ui/{table.tsx,card.jsx,badge.jsx,input.jsx,label.jsx,textarea.jsx,select.jsx,switch.jsx,button.jsx,sonner.tsx,status-card.jsx}`, `components/deploy/RegistryDeployPage.jsx`, + ~30 fichiers métier à verts harmonisés (voir `git status`).
- **Validation (2026-11-28)** : pas de build prod (consigne). Dev server `admin-panel-dev` (http://172.18.0.30:3010, hot-reload) — routes en HTTP 200 sans erreur de compilation dans les logs : `/`, `/monitoring/sites`, `/monitoring/alertes`, `/monitoring/activite`, `/settings`, `/docker`, `/docker/stats`, `/docker/volumes`, `/vps/fichiers`, `/vps/stats`, `/vps/backups`, `/vps/sql`, `/clients`, `/deploy`, `/logs`, `/nas`, `/seaweedfs`, `/tailscale`, `/caddy`, `/wordpress/dashboard` (`/agence` → 404 normal ; `/agence/sites` → 307 vers `/monitoring/sites`). Contrôle navigateur (Chromium) : rendu dark OK — cards en `bg-card`, badges `bg-primary` ambre (`/deploy`), inputs/switchs/selects/labels rendus (`/settings` 8 inputs + 6 switches, `/logs`, `/vps/stats`, `/deploy` 11 triggers select), 51 règles `dark:` actives. Erreurs console vues (hydration home `<a><a>`, `/monitoring/sites`, `/docker`, `/vps/stats`, `/vps/fichiers`) **pré-existantes** : reproduites à l'identique après `git stash` du travail puis `git stash pop`. `tsc --noEmit` (exécuté dans le conteneur dev) : 0 erreur.
- **Preuve git (2026-11-28)** : racine `git status --porcelain` → ` M apps/admin-dashboard/admin-panel` + ` M apps/admin-dashboard/AGENTS.md` (index autorisé, plan étape 10) + `?? equipe/` (notes d'équipe non suivies) — **aucun fichier modifié hors `apps/admin-dashboard/`** ; sous-module panel : 49 entrées `git status --porcelain`, toutes sous `admin-panel/` ; derniers commits racine `8d786a2` (2026-11-24 23:05) et panel `ce15a9d` (2026-11-24 22:37) → **aucun commit effectué**.

---

## Points d’attention

- Dev : `npm run docker:dev` → `dev.vps.graphandco.com` (hot-reload)
- Prod : `npm run docker:deploy` (build + push + recreate) — seulement si demandé
- Préserver le design system existant (pas de redesign générique)
- Documenter ici après chaque changement UI non trivial
