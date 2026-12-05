# Changelog

Toutes les modifications notables de ce projet sont documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Chaque version porte un **titre** et distingue les **évolutions fonctionnelles**
(perceptibles à l'usage) des **évolutions techniques** (internes, outillage, plomberie).

## [Unreleased]

## [1.10.0] - 2026-12-05 — Symfony 8.2 & retrait de Flowbite

### ✨ Fonctionnel
- **Menu latéral et menus déroulants sur Stimulus** — le tiroir mobile, les notifications et le menu utilisateur se ferment au clic à l'extérieur et avec Échap.
- **Version affichée à jour** — le badge de la page d'accueil indique la version courante (il restait à v1.5).

### 🔧 Technique
- **Flowbite retiré** — paquet npm, entrées importmap (`@popperjs/core`, `flowbite-datepicker`) et `tales-from-a-dev/flowbite-bundle` supprimés ; la pile front se réduit à Tailwind CSS 4, Symfony UX Toolkit et Stimulus (ADR-0002, qui remplace l'ADR-0001).
- **Contrôleurs Stimulus `drawer` et `dropdown`** — nouveaux, couverts par `tests/e2e/drawer-dropdown.spec.ts`. Le contrôleur `flowbite-modal` devient `modal` et les icônes `flowbite:*` passent à `tabler:*`.
- **Symfony 8.1 → 8.2** — avec Symfony UX 3.8, Doctrine ORM 3.8 / DBAL 4.6, Twig 3.31, PHPUnit 13.5, Mago 1.64, PHP Insights 2.15.1, Playwright 1.65 et Tailwind CSS 4.3.5.
- **Recettes Flex à jour** — les 21 recettes en attente sont appliquées. Configuration des composants déplacée sous leur propre clé racine (`messenger:`, `mailer:`, `cache:`…), transport `failed` de Messenger signé (`sign: true`), `user_checker_on_refresh` activé sur le pare-feu, `config/schema.json` ajouté.
- **Jetons CSRF répartis** — `csrf.yaml` devient `form.yaml` (jeton `submit`) ; `csrf_protection.yaml` porte `authenticate`, `logout` et `switch_user`.

## [1.9.1] - 2026-11-02 — Pipeline forge documenté

### 🔧 Technique
- **Instructions Claude Code alignées sur forge** — `CLAUDE.md` liste les skills `/forge:*` réellement disponibles à la place des anciens `/workflow:*`, décrit le multi-étapes avec les phases du pipeline forge et précise de quelle marketplace vient chaque plugin.
- **Plugin forge activé sous son nom actuel** — `.claude/settings.json` active `forge@forge` au lieu de l'ancien `workflow@forge`.

## [1.9.0] - 2026-10-29 — Outillage qualité Mago

### ✨ Fonctionnel
- **Raccourcis de la page d'accueil corrigés** — le bloc « Démarrer » affiche les vraies commandes (`make serve`, `make phpunit`, `make quality`).

### 🔧 Technique
- **Mago remplace PHP-CS-Fixer et PHPStan** — formatage, lint (intégrations Symfony, Doctrine, PHPUnit) et analyse statique stricte, configurés dans `mago.toml`.
- **Règles d'architecture vérifiées** — `make guard` contrôle les interdits du projet : QueryBuilder hors repository, service injecté dans une entité, conventions de nommage des contrôleurs et repositories.
- **Nouvelles cibles qualité** — `fmt`, `fmt-check`, `mago-lint`, `mago-lint-fix`, `analyze`, `guard` et `qa-full`. `quality` ne compile plus les assets. Les cibles `phpstan`, `php-cs-fix` et `php-cs-check` sont retirées.
- **PHP Insights aligné sur Mago** — les règles de style qui contredisaient Mago sont retirées.
- **Code renforcé** — `declare(strict_types=1)` partout, classes `final`, `#[\Override]`, `#[\SensitiveParameter]` sur les mots de passe.
- **Dépendances à jour** — Symfony 8.1.7 → 8.1.10, Symfony UX 3.5 → 3.6, Doctrine ORM 3.7.5, PHPUnit 13.4, AI Mate 0.14 → 0.15, PHP Insights 2.15, Playwright 1.64.
- **Recettes Flex à jour** — doctrine-bundle, mailer, notifier, security-bundle, stimulus-bundle et ux-turbo. Les recettes doctrine-migrations-bundle et framework-bundle sont marquées à jour sans appliquer leurs changements (déplacement des migrations, suppression de `CLAUDE.md`).

## [1.8.0] - 2026-09-28

### Added
- Tests fonctionnels PHPUnit : smoke test des URL et `SecurityControllerTest` (redirection des anonymes, connexion, identifiants invalides, déconnexion).
- Cible `make db-test` (migrations + fixtures en env test), exécutée avant les cibles PHPUnit.
- Tests E2E Playwright : navigation Turbo, modal, survol du lien de déconnexion.
- AI Mate en CLI : `AGENTS.md`, `mate/AGENT_INSTRUCTIONS.md` et 7 skills (`.agents/skills/mate-*`, miroir dans `.claude/skills/`) générés par `mate discover`, relancé automatiquement après `composer install` / `update`.
- `Kernel::getAllowedEnvs()` restreint `APP_ENV` à `prod`, `dev` et `test` (recette FrameworkBundle).

### Changed
- Montée majeure de `symfony/ai-mate` et extensions 0.10 → 0.14 : le serveur MCP est remplacé par la CLI `symfony php vendor/bin/mate` ; outils maison dans le namespace `Mate\`.
- Montée de Turbo 7.3 → 8.0, avec préchargement au survol désactivé.
- Montée majeure de `symfonycasts/tailwind-bundle` 0.14 → 1.0 et de Tailwind CSS 4.3.0 → 4.3.3.
- Mise à jour des dépendances : Symfony 8.1.1 → 8.1.7, Symfony UX 3.2 → 3.5, Doctrine ORM 3.6 → 3.7, DoctrineBundle 3.2 → 3.3, PHPUnit 13.2 → 13.3, PHPStan 2.2.16, Twig 3.30, Playwright 1.60 → 1.63, `@types/node` 25 → 26.
- Recettes Flex mises à jour (doctrine-bundle, framework-bundle, web-profiler-bundle, php-cs-fixer, monolog-bundle).
- Contrôleur Stimulus du modal UX Toolkit renommé `modal` → `flowbite-modal`.

### Fixed
- Erreur 500 en prod et en test sur toutes les pages du layout, qui liait la route `app_test_email` réservée au dev.
- Flowbite réinitialisé après chaque navigation Turbo (menus et drawer inactifs après la connexion).
- Collision entre le modal UX Toolkit et le JS de Flowbite sur l'attribut `data-modal-target`.
- Build Tailwind local sous macOS 27 (binaire v4.3.0 rejeté pour signature invalide).
- Texte parasite affiché par `tests/bootstrap.php` à chaque lancement de PHPUnit.

### Removed
- Serveur MCP `symfony-ai-mate` de `.mcp.json`, remplacé par la CLI Mate.
- CI/CD GitHub (`.github/workflows/ci.yml`) et cible `make ci` (équivalent local : `make lint phpunit`).
- Dépendances transitives `symfony/uid` et `php-http/discovery`, qui n'arrivaient que via `mcp/sdk`.

### Security
- `mcp/sdk` retiré (CVE-2026-53965) ; `postcss` et `nanoid` corrigés via `npm audit fix`.

## [1.7.0] - 2026-07-14

### Changed
- Montée de Symfony 8.0 → 8.1 (framework-bundle et tous les composants).
- Montée majeure des outils AI Mate : `symfony/ai-mate` et extensions 0.9 → 0.10.
- Montée majeure de `symfonycasts/tailwind-bundle` 0.12 → 0.14.
- Mise à jour des dépendances de qualité et frontend : PHPStan 2.1 → 2.2, PHPUnit 13.1 → 13.2, Twig 3.26 → 3.28, Symfony UX 3.0 → 3.2, PHP-CS-Fixer, DoctrineBundle, Flex, etc.

## [1.6.1] - 2026-05-31

### Added
- Intégration de PHP Insights (dépendances isolées dans `tools/phpinsights`) avec la cible `make insights`.
- Extension PHPStan de complexité cognitive (`tomasvotruba/cognitive-complexity`).
- Nouvelles cibles Makefile : couverture PHPUnit (`phpunit-coverage`, `-text`, `-clover`), filtres (`phpunit-filter`, `playwright-file`), `serve-d`, `update`, `db-validate`, `cache-clear`, `migrate-rollback`, `clean`. Aide `make help` colorée et sectionnée.
- Activation du plugin `workflow@forge` via `.claude/settings.json`.

### Changed
- PHPStan passe au niveau 10 (complexité cognitive exclue des Entity/Form/Repository).
- Cibles Makefile renommées : `start` → `serve`, `test` → `phpunit`.
- Documentation synchronisée (README, CLAUDE.md) : PHPUnit 13, nouvelles commandes.

## [1.6.0] - 2026-05-29

### Added
- Page Design System listant tous les composants UX Toolkit Flowbite 4 avec leurs variants et exemples interactifs.
- Intégration de `tales-from-a-dev/flowbite-bundle` comme form theme Symfony pour styler automatiquement les formulaires avec les classes Flowbite/Tailwind.

### Changed
- Alignement des tokens couleur sur les valeurs par défaut Flowbite (blue→violet, emerald→green, rose→red, orange→amber).
- Mise à jour de la typographie : Roboto (corps), Montserrat (display), PT Mono (mono) via Google Fonts.

## [1.5.1] - 2026-05-26

### Changed
- Uniformisation des cibles Makefile : `test-unit` → `phpunit`, `test-e2e` → `playwright`, `cs-fix` → `php-cs-fix`, `cs-check` → `php-cs-check`. Alias `lint` et `ci` clarifiés.

### Removed
- Worker `mate` retiré de `.symfony.local.yaml` (l'extension tourne désormais via MCP, pas via un worker Symfony CLI).

## [1.5.0] - 2026-05-26

### Added
- Intégration de Symfony UX Toolkit avec dépendances `tales-from-a-dev/twig-tailwind-extra` et `twig/html-extra`.
- Composant Twig `<twig:Button>` (`templates/components/Button.html.twig`) avec variants `html_cva` (brand, secondary, outline, ghost, etc.), tailles, formes et fusion intelligente via `tailwind_merge`.
- ADR-0001 documentant la stack front du template (Paper + Tailwind 4 + Flowbite 4 + UX Toolkit).

### Changed
- Page d'accueil (`templates/page/index.html.twig`) : boutons inline migrés vers `<twig:Button>`.

## [1.4.0] - 2026-05-26

### Added
- Design system "Paper" documenté dans `DESIGN.md` (tokens couleurs, typographie Roboto/Montserrat/PT Mono, radius, spacing).
- Intégration Flowbite 4 (drawer sidebar, toasts flash, datepicker) via importmap (`flowbite`, `@popperjs/core`, `flowbite-datepicker`).

### Changed
- Redesign complet des templates `base.html.twig`, `security/login.html.twig`, `page/index.html.twig`, `common/flash-messages.html.twig` autour du design system "Paper".
- Réécriture de `assets/styles/app.css` avec variables `@theme` issues du design system et `@source` Flowbite.
- Bumps de dépendances : Tailwind 4.3, Symfony UX 3.x (stimulus-bundle, icons, live-component, turbo), PHPUnit 13, phpdocumentor 6, ai-mate 0.9, Playwright 1.60.

## [1.3.0] - 2026-05-15

### Added
- Industrialisation du repo en template GitHub publiable (fichiers `.github/`, instructions de bootstrap, métadonnées de template).

## [1.2.0] - 2026-04-20

### Changed
- BREAKING : bascule de PostgreSQL vers SQLite (`var/data.db`). `DATABASE_URL` mis à jour dans `.env`, `.env.dev` et `.env.test`.
- Migrations régénérées pour les types SQLite (`INTEGER PRIMARY KEY AUTOINCREMENT`, `CLOB`).
- `compose.yaml` ne lance plus que Mailpit ; volume `db-dev-data` retiré.
- Cibles `Makefile` `db-create`, `db-drop`, `db-reset` adaptées au fichier SQLite.

### Removed
- Service `database` (PostgreSQL 18) et migration PostgreSQL `Version20260128202734.php`.
- Clés `identity_generation_preferences` et `dbname_suffix` PostgreSQL dans `config/packages/doctrine.yaml`.

## [1.1.0] - 2026-04-20

### Added
- Cible `Makefile init` couvrant `composer install`, `npm install`, `playwright install`, `tailwind:build`, `db-reset`.
- Cibles `Makefile` Docker (`up`, `down`), tests découpés (`test-unit`, `test-e2e`) et base (`db-create`, `db-drop`, `db-reset`, `migrate`, `migration`, `fixtures`).
- Worker `mate` dans `.symfony.local.yaml` pour démarrer automatiquement le serveur MCP `symfony/ai-mate`.

### Changed
- `make serve` lance désormais Symfony en arrière-plan (`symfony serve -d`).

### Removed
- Outillage GSD (`.claude/agents/gsd-*`, `.claude/commands/gsd/*`, `.claude/get-shit-done/`, hooks `gsd-*.js`).
- Skills Symfony locaux (`.agents/skills/symfony-*`, `skills-lock.json`) — le template s'appuie désormais sur les skills installés dans `~/.claude/`.

## [1.0.0] - 2026-03-17

### Added
- Tests E2E Playwright : `playwright.config.ts` (baseURL `https://template.wip`), `tests/e2e/login.spec.ts`, `package.json` avec script `test:e2e`.
- Serveurs MCP pour Claude Code (`.mcp.json`) : Symfony AI Mate (profiler, logs, services), Playwright MCP, Chrome DevTools MCP.
- Packages `symfony/ai-mate`, `symfony/ai-monolog-mate-extension`, `symfony/ai-symfony-mate-extension` et répertoire `mate/`.

### Changed
- BREAKING : remplacement de Symfony Panther par Playwright pour les tests E2E.
- `CLAUDE.md` restructuré : section Architecture & Responsabilités (couches, arbre de décision, anti-patterns) à la place du glossaire encyclopédique.
- `README.md` mis à jour avec les nouvelles commandes et la section MCP.

### Removed
- Symfony Panther, `php-webdriver`, `bdi` et configuration Panther dans `phpunit.dist.xml`.
- Fichier `.env.test` (configuration déplacée dans `phpunit.dist.xml`).

## [0.6.0] - 2026-01-29

### Added
- Entité `User` (`UserInterface`, `PasswordAuthenticatedUserInterface`) et `SecurityController` pour login/logout.
- Configuration `security.yaml` avec `form_login` et hachage de mot de passe.
- Templates de connexion (`templates/security/login.html.twig`).
- Utilisateur de test `admin@example.com` dans `AppFixtures`.
- Test E2E Panther `tests/Panther/LoginTest.php` validant le flux de connexion en navigateur réel.

## [0.5.0] - 2026-01-27

### Added
- Route `/test-email` (`PageController`) déclenchant un envoi via `symfony/mailer`.
- Test fonctionnel `MailpitTest.php` qui vérifie la réception de l'e-mail via l'API Mailpit.

### Changed
- `MESSENGER_TRANSPORT_DSN=sync://` en environnement de test pour exécuter les e-mails de façon synchrone.
- `.env` aligné sur les identifiants de `compose.yaml`.

## [0.4.0] - 2026-01-27

### Changed
- Migration de tous les SVG vers Symfony UX Icon (jeu d'icônes Tabler), avec syntaxe composant Twig `<twig:ux:icon name="..." />`.
- Sidebar simplifiée : seules `Dashboard` et `Settings` conservées ; menu utilisateur réduit à `Sign out`.
- Uniformisation desktop/mobile de la mise en page.
- Noms de contrôleurs Stimulus alignés sur les conventions Symfony (underscores → tirets).

### Fixed
- Notifications flash : fermeture automatique et via bouton désormais fonctionnelles ; animations d'entrée/sortie corrigées.

## [0.3.0] - 2026-01-26

### Added
- Symfony Panther pour les tests E2E avec support JavaScript, extension Panther dans PHPUnit et premier test fonctionnel.
- `bdi` (Browser Driver Installer) pour gérer les drivers de navigateur.
- DoctrineFixturesBundle pour la génération de données de test.

### Changed
- `phpunit.dist.xml` et `.env.test` adaptés à Panther.

## [0.2.0] - 2026-01-26

### Added
- PHPStan (niveau élevé) pour l'analyse statique et PHP-CS-Fixer pour un style de code cohérent.
- Template `base.html.twig` enrichi : sidebar responsive, header de navigation, zone de contenu principale.
- Composants UI Tailwind Elements.

### Changed
- `.gitignore` optimisé et dépendances de développement mises à jour.

## [0.1.0] - 2026-01-26

### Added
- Première version : Symfony 8.0 sur PHP 8.4.
- Stack locale : PostgreSQL 18 et Mailpit via Docker Compose.
- Frontend Tailwind CSS avec Symfony UX (Stimulus, AssetMapper).
- Automatisation via Symfony CLI (watch Tailwind, services Docker).

[Unreleased]: https://github.com/gabrielmustiere/symfony-template/compare/v1.10.0...HEAD
[1.10.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.9.1...v1.10.0
[1.9.1]: https://github.com/gabrielmustiere/symfony-template/compare/v1.9.0...v1.9.1
[1.9.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/gabrielmustiere/symfony-template/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.5.1...v1.6.0
[1.5.1]: https://github.com/gabrielmustiere/symfony-template/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/gabrielmustiere/symfony-template/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/gabrielmustiere/symfony-template/compare/v0.6.0...v1.0.0
[0.6.0]: https://github.com/gabrielmustiere/symfony-template/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/gabrielmustiere/symfony-template/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/gabrielmustiere/symfony-template/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/gabrielmustiere/symfony-template/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/gabrielmustiere/symfony-template/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/gabrielmustiere/symfony-template/releases/tag/v0.1.0
