# ADR-0002 — Retrait de Flowbite : Tailwind CSS 4 + UX Toolkit + Stimulus

- **Statut** : accepted
- **Date** : 2026-12-05
- **Déciders** : @gabrielmustiere
- **Story liée** : —

## Contexte

L'ADR-0001 a retenu Flowbite 4 pour les composants interactifs du template, en notant comme coût assumé sa dépendance à un projet dont le cycle de release ne suit pas Symfony. Lors de la mise à jour des dépendances du 2026-12-05 (passage à Symfony 8.2), Flowbite sort en majeure 5.0.0 (npm et importmap), alors que `tales-from-a-dev/flowbite-bundle` (thème de formulaires) cible Flowbite 4.

L'inventaire de l'usage réel montre que Flowbite n'apporte presque plus rien : aucun formulaire Symfony n'utilise le thème du bundle, les tokens Paper (`text-body`, `bg-brand`…) sont définis localement dans `assets/styles/app.css`, les composants UX Toolkit (Modal, Tabs, Alert…) ont leurs propres contrôleurs Stimulus, et le JS Flowbite (`initFlowbite()`, relancé à chaque rendu Turbo dans `assets/app.js`) ne pilotait que le drawer sidebar et deux dropdowns de `templates/base.html.twig`. Le datepicker n'était utilisé nulle part.

## Decision drivers

- **Réduire la surface de dépendances front** — chaque upgrade majeur ne doit plus imposer d'absorber les ruptures d'une librairie tierce pour quelques interactions.
- **Alignement Symfony UX** — interactions pilotées par Stimulus, compatibles Turbo sans réinitialisation manuelle.
- **Theming centralisé** — les tokens restent dans `@theme` (`assets/styles/app.css`), sans dépendre du thème d'un tiers.

## Options considérées

### Option A — Retirer Flowbite (retenue)

Supprimer `flowbite` (npm + importmap, avec `@popperjs/core` et `flowbite-datepicker`) et `tales-from-a-dev/flowbite-bundle`. Remplacer drawer et dropdowns par deux contrôleurs Stimulus maison (`drawer`, `dropdown`), renommer `flowbite-modal` en `modal`, remplacer les icônes Iconify `flowbite:*` par `tabler:*`.

- Aligne avec **Réduire la surface** : oui — trois dépendances en moins, aucune librairie UI tierce à suivre.
- Aligne avec **Alignement Symfony UX** : oui — toutes les interactions passent par Stimulus, plus de `initFlowbite()` après chaque rendu Turbo.
- Aligne avec **Theming centralisé** : oui — inchangé, les tokens étaient déjà locaux.
- Coût / trade-off : deux contrôleurs (~25 lignes chacun) à maintenir ; positionnement des menus en CSS (`absolute`) au lieu de Popper.

### Option B — Monter en Flowbite 5

Mettre à jour npm/importmap en 5.0.0 et vérifier la compatibilité du bundle de thème de formulaires.

- Aligne avec **Réduire la surface** : non — on garde la dépendance et on absorbe une majeure pour trois interactions.
- Aligne avec **Alignement Symfony UX** : partiel — Flowbite reste piloté par data-attributes mais exige le hook Turbo.
- Coût / trade-off : migration des ruptures v5, bundle potentiellement incompatible.

### Option C — Statu quo Flowbite 4

Rester figé en 4.0.2.

- Tentant : zéro effort immédiat.
- Insuffisant : la dette grossit à chaque upgrade Tailwind/Symfony UX, et la version 4 cessera d'être maintenue.

## Décision

**Option retenue : A**

C'est la seule option qui supprime la dépendance (driver 1) au lieu de la reporter, pour un coût faible puisque Flowbite ne pilotait que trois interactions. Elle renforce l'alignement Symfony UX (driver 2) en unifiant toutes les interactions sous Stimulus, et le theming (driver 3) n'est pas affecté.

## Conséquences

**Positives**

- Stack front réduite à Tailwind CSS 4 + Symfony UX Toolkit + `twig-tailwind-extra` + Stimulus.
- Plus de réinitialisation JS à brancher sur les événements Turbo.
- Les upgrades Tailwind ne sont plus conditionnés à la compatibilité de Flowbite.

**Négatives / coûts assumés**

- Contrôleurs `drawer` et `dropdown` maison (`assets/controllers/`) à maintenir, couverts par `tests/e2e/drawer-dropdown.spec.ts`.
- Pas de positionnement dynamique (Popper) : les menus sont ancrés en CSS sous leur déclencheur.
- Plus de datepicker clé en main : un futur besoin passera par `<input type="date">` ou un composant dédié.

**Suites obligatoires**

- Aucune — le retrait est réalisé dans le même changement que cet ADR.

## Links

- ADR superseded : ADR-0001 (`docs/adr/0001-stack-front-paper-flowbite-ux-toolkit.md`)
- Contrôleurs : `assets/controllers/drawer_controller.js`, `assets/controllers/dropdown_controller.js`, `assets/controllers/modal_controller.js`
- Theming : `assets/styles/app.css`
- Références externes :
  - Symfony UX Toolkit — https://symfony.com/bundles/ux-toolkit/current/index.html
  - Stimulus — https://stimulus.hotwired.dev/
