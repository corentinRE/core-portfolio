# AGENTS.md — CoRe. Portfolio & CoRe UI

> Contexte et règles de collaboration pour toute IA intervenant dans ce dépôt.
> Dernière révision : 29 décembre 2026. Vérifier les fichiers et Git avant de considérer les informations d’avancement comme actuelles.

## 1. Comprendre le projet

- **Dépôt GitHub :** `corentinRE/core-portfolio`.
- **Produit :** **CoRe.**, portfolio personnel de **Remy Corentin** ; nom construit à partir de *Corentin Remy*, avec un clin d'œil à .NET Core.
- **Signature :** « Au cœur de vos projets web. »
- **Positionnement :** développeur Full Stack, spécialisé en Angular, proposant des **sites vitrines** et des **applications web sur mesure**.
- **Public :** clients potentiels et recruteurs/entreprises, au sein d'un même site.
- **Objectif parallèle et majeur :** construire **CoRe UI**, un Design System Angular réellement réutilisable dans de futurs projets. Le portfolio sert de terrain d'application et de validation de la bibliothèque.
- **Forme du portfolio :** principalement une page avec ancres, avec des pages d'études de cas envisagées ultérieurement.
- **Langue de collaboration et des contenus actuels du portfolio :** français. Les noms techniques, classes et identifiants sont généralement en anglais.

## 2. Direction artistique validée

- Univers **clair, moderne, professionnel, créatif et éditorial**, avec une touche graphique/technique.
- Accent vert profond `#137A68`, fond clair `#F7F7F3`, texte sombre `#17211F`, accent menthe `#E6F2ED`.
- Typographies auto-hébergées via Fontsource : **Space Grotesk Variable** (titres), **Inter Variable** (texte et interface), **IBM Plex Mono** (repères et détails techniques).
- Préférer une hiérarchie visuelle forte, des espaces généreux et des compositions variées ; éviter d'utiliser la même grille de cartes pour toutes les sections.
- Les maquettes et directions visuelles doivent être **présentées et validées par l'utilisateur avant toute implémentation**. Après validation, passer au code, aux tests et aux contrôles responsive. Les corrections purement techniques peuvent être traitées directement.
- Ne pas modifier sans raison le rendu des sections déjà validées.

## 3. Stack et commandes vérifiées

- **Angular 22**, Angular CLI, composants **standalone**, TypeScript, templates Angular modernes (`@for`, `@if`), **SCSS**.
- Tests unitaires via **Vitest** (builder Angular), package manager **npm**.
- Développement sous **Windows**, avec **PowerShell** et **VS Code**.
- Commandes depuis la racine du dépôt :
  - `npm install` : installer les dépendances (si nécessaire).
  - `npm start` : serveur local (`http://localhost:4200/`).
  - `npm run build` : build de production.
  - `npx ng test --no-watch` : exécuter les tests.
  - `git diff --check` : détecter certaines erreurs d'espacement dans le diff.
  - `git status` : vérifier la branche et les modifications locales.
- Ne pas supposer l'existence d'un script de lint ou d'un framework e2e : vérifier `package.json`.
- Budget des styles de composants dans `angular.json` : avertissement **5 kB**, erreur **8 kB**.
- **Docker, Prisma et Vercel** sont des pistes à explorer, **pas** des éléments à présumer installés ou utilisés dans le dépôt.

## 4. Architecture existante et architecture cible

```text
src/
├── app/
│   ├── app.routes.ts
│   ├── design-system/
│   │   ├── atoms/
│   │   │   └── button/                # coreButton (directive/composant attribut)
│   │   ├── molecules/
│   │   │   └── section-heading/       # core-section-heading
│   │   └── layout/
│   │       └── container/             # core-container
│   └── features/
│       ├── home/
│       │   ├── home.ts / home.html / home.scss
│       │   └── sections/
│       │       ├── hero/
│       │       ├── services/           # service-card spécifique au portfolio
│       │       ├── projects/           # project-card spécifique au portfolio
│       │       └── method/             # timeline spécifique au portfolio
│       └── ui-showcase/                # Playground de CoRe UI
├── styles/
│   ├── tokens/_primitives.scss
│   └── themes/_core.scss
└── styles.scss
```

Routes connues : `/` (portfolio), `/dev/ui` (Playground et documentation visuelle des tokens/composants).

**Important :** l’arborescence ci-dessus décrit la version existante sur `main`, pas la nouvelle architecture. Inspecter les fichiers réels avant de proposer des chemins, des imports, des commandes ou des modifications.

### Architecture cible VALIDÉE (migration non encore réalisée)

- Conserver **un seul workspace Angular** et un seul dépôt GitHub pour l'instant, avec deux projets distincts :
  - `src/` : application **CoRe Portfolio**.
  - `design-system/` **à la racine** : vraie bibliothèque Angular **CoRe UI**, dotée de son propre build, de `public-api.ts` et de la configuration de packaging.
- Le workspace Angular existe déjà ; **ne pas recréer le projet** avec `ng new`. Ajouter la library dans le workspace en choisissant la racine `design-system/` (et vérifier la commande selon la version Angular CLI installée).
- Le portfolio doit importer les exports de CoRe UI depuis **son point d'entrée public** (nom de package à définir), jamais depuis des fichiers internes à la bibliothèque ; tester le build de la bibliothèque et celui de l’application indépendamment.
- À terme, CoRe UI pourra être publié comme package npm et éventuellement déplacé dans **un dépôt GitHub dédié**. Un dépôt distinct n'est **pas obligatoire** pour publier le package. Préserver une séparation facilitant l'extraction future.
- Garder **le thème propre à la marque CoRe Portfolio** dans l'application, tandis que CoRe UI définit des primitives, tokens et mécanismes de thème réutilisables. Prévoir une distribution claire des styles sans importer le SCSS interne depuis les composants du portfolio.
- **Ne pas confondre l'état cible avec l'état réellement implémenté.** La branche de migration a été créée par l'utilisateur, mais la génération et le déplacement des composants ne sont pas encore confirmés.

### Architecture de contenu VALIDÉE (non encore réalisée)

- Organiser le contenu éditorial du portfolio dans `src/app/content/`, **par page ou domaine**, par exemple `home/`, `projects/`, `shared/`.
- Séparer les types (`*.types.ts` : contrats TypeScript) des données (`*.data.ts` : textes, listes, liens et contenus éditoriaux), plutôt que de placer toutes les données dans les composants ou dans les templates.
- Préférer les objets typés en TypeScript (`satisfies` si approprié), pas un CMS, une API ou du JSON tant que cela n'est pas nécessaire.
- Les composants de `features/` **affichent** les contenus ; ils conservent leur structure HTML, interactions et styles. Ne pas externaliser mécaniquement chaque détail décoratif.
- Éviter les fichiers de types excessifs pour de petits éléments locaux et ne pas déplacer les données propres au portfolio dans la bibliothèque CoRe UI.
- **État existant** : `PortfolioProject` est défini dans `src/app/features/home/sections/projects/project-card/portfolio-project.ts` et les projets sont dans `projects.ts` ; les étapes Method sont dans `method.ts` ; Hero et Services ont des textes dans leurs templates.


## 5. Design System : principes de conception VALIDÉS

- Suivre **Atomic Design** comme grille de réflexion, **pas** comme obligation de transformer chaque balise HTML en composant Angular. L’atomicité désigne **la composition et les responsabilités**, pas le nombre de propriétés qu’un composant expose.
- Construire des composants **complets, cohérents, accessibles et personnalisables de manière encadrée**. Ne pas exposer toutes les propriétés CSS en inputs Angular.
- Distinguer **attributs/comportements natifs HTML** (ex. `type`, `disabled`, `href`, `aria-*`), **API de composant** (ex. `variant`, `tone`, `size`, `loading`) et **Design Tokens/thèmes** (couleurs, bordures, ombres, rayons, espacement, typographie).
- Utiliser des variantes et des inputs qui expriment de **vrais usages sémantiques**, tandis que les détails visuels passent par des tokens CSS personnalisables (primitifs → sémantiques → composants, lorsque nécessaire).
- Conserver des valeurs par défaut cohérentes. Examiner les combinaisons de variantes et garantir contraste, focus, accessibilité et maintenance.
- **Avant chaque nouveau composant ou refonte**, rédiger et faire valider une fiche de conception : responsabilité, cas d’usage, API publique, variantes, tokens, états/interactions, accessibilité, composition, tests et exemples dans le Playground. **Aucun code complet sans validation explicite** de l'utilisateur.
- **Button actuel = première base, pas API finale** : `primary`/`secondary`/`ghost`, `sm`/`md`/`lg`. Une future refonte doit examiner notamment `variant` vs `tone`, icônes, largeur, loading, états et thèmes. Pour les liens `<a>`, le `disabled` natif ne fonctionne pas comme sur `<button>` : concevoir des comportements accessibles si ce cas est pris en charge.
- Définir les responsabilités clairement :
  - **Tokens :** valeurs primitives et rôles sémantiques ; styles de composant seulement lorsqu'un besoin réel apparaît.
  - **Atoms / primitives :** petites briques réutilisables.
  - **Molecules :** compositions génériques.
  - **Layout :** largeur, alignement, espacement structurel.
  - **Features :** contenu et logique propres au portfolio.
- Réutiliser les éléments de CoRe UI dès que pertinent ; les composants spécifiques `ServiceCard` et `ProjectCard` peuvent composer des éléments génériques sans devenir eux-mêmes génériques.
- Préférer **`ng-content`** pour les composants d'enveloppe (comme `Container` et la future `Card`) plutôt que d'imposer de nombreux inputs `title`, `description`, `image`, etc.
- Ne pas créer de nouvelles abstractions uniquement pour atteindre un certain nombre d'Atoms/Molecules. L'utilisation réelle, l'API simple, l'accessibilité et la réutilisabilité priment.
- Les styles typographiques `Heading`, `Text` ou les petits labels peuvent rester des tokens/classes s'ils n'ont pas besoin de comportement Angular.
- Maintenir des éléments HTML sémantiques : `section`, `article`, `h1`–`h3`, `ol`, `a`, `button`, `aria-labelledby`, etc. Ne pas traiter une carte purement informative comme un bouton.
- Concevoir mobile et desktop ; respecter `prefers-reduced-motion` lorsque pertinent.
- Conserver les tokens existants lors des refactorisations afin d'éviter les régressions visuelles.

### Tokens actuels

- Primitifs : `src/styles/tokens/_primitives.scss` : palette, espacements (`--ds-space-*`), rayons (`--ds-radius-*`), tailles et graisses de police, interlignages, ombres, durées.
- Sémantiques : `src/styles/themes/_core.scss` : `--color-background`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-primary`, `--color-border`, `--color-border-subtle`, etc.
- Fonts : `--font-heading`, `--font-body`, `--font-code`.
- Ne pas remplacer une bordure à **12 %** d'opacité par `--color-border-subtle` (**10 %**) sans validation visuelle.

### Composants CoRe UI disponibles

- **Button** : variantes primary/secondary/ghost, tailles sm/md/lg, liens et boutons natifs ; documenté dans `/dev/ui`.
- **SectionHeading** : eyebrow, title, description, niveau `h2`/`h3`, alignement ; documenté dans `/dev/ui`.
- **Container** : limite de largeur **76rem**, centrage, padding horizontal **1.5rem** puis **1rem** sous `700px`, contenu projeté via `ng-content` ; intégré dans Hero, Services, Projects et Method, et documenté dans `/dev/ui`.
- **Playground `/dev/ui`** : démonstrations de composants et fondations (couleurs, typographie, spacing, radius, shadows, motion).

## 6. État fonctionnel du portfolio (vérifié sur `main` le 28/12/2026)

- **Hero :** signature, présentation, deux CTA (`#contact`, `#realisations`) et composition graphique technique ; responsive.
- **Services :** sites vitrines et applications web sur mesure, avec deux `ServiceCard`.
- **Réalisations :** trois `ProjectCard` (voir ci-dessous).
- **Méthode :** timeline éditoriale en quatre étapes — Comprendre, Concevoir, Développer, Faire évoluer — avec un fond dégradé et une composition en deux colonnes sur desktop.
- **Contact :** actuellement un emplacement provisoire ; vraie section à concevoir.
- **À propos :** section à concevoir ; des pages détaillées de projets sont également envisagées.
- Ne pas inventer des sections achevées ou des fonctionnalités présentes sans vérification du code.

### Projets du portfolio : formulations factuelles

1. **KFet** : projet étudiant **de groupe**, application de cafétéria (Angular, .NET, SQL Server). Contribution transversale au sein de l'équipe ; ne pas revendiquer l'intégralité du développement.
2. **BizzReport** : stage / projet de fin d'études en Business Intelligence, centralisation et transformation de données (SQL Server, SSIS, Data Warehouse) et restitution Power BI.
3. **Weather Dashboard** : projet personnel d'apprentissage Angular / TypeScript / API, **basé sur un tutoriel avec adaptations** ; ne pas le présenter comme une création entièrement originale.

Ne pas inventer de missions clients, de résultats chiffrés, de captures de projets ou de technologies non vérifiées.

## 7. Travail fusionné, décisions et état d’avancement

Pull Requests vérifiées dans `main` :

- **#1–#4** : premiers tokens, Button, Fontsource et SectionHeading.
- **#5–#8** : Hero, budget SCSS, Services et Projects.
- **#9** : Method.
- **#10** : consolidation des Design Tokens et Playground.
- **#11** : `Container`, démonstration et intégration dans les sections ; **fusionnée le 28 décembre 2026**.

### État déclaré par l’utilisateur (29/12/2026)

- La branche **`refactor/core-ui-library` a été créée** localement par l'utilisateur, après la fusion de la PR #11.
- Le fichier **`AGENTS.md` a été rédigé et validé**, mais n'a pas encore été ajouté/committé dans le dépôt. Le placer à la racine du workspace ; l'intégrer à la PR de migration une fois actualisé.
- **Aucune génération de bibliothèque Angular ni migration de composants ni migration de données n'a encore été confirmée.** Ne pas faire comme si les étapes avaient été exécutées.

### Ordre de travail souhaité

1. Dans la branche de migration existante, **générer** la bibliothèque Angular `core-ui` dans `design-system/` et vérifier la configuration du workspace et les builds, sans déplacer immédiatement les composants.
2. **Migrer** Button, SectionHeading et Container, leurs tests, l'API publique et les imports du portfolio ; préserver le fonctionnement du Playground `/dev/ui`.
3. **Réorganiser** les tokens, l’intégration des styles et le thème CoRe, en assurant une personnalisation par les applications consommatrices.
4. **Valider** indépendamment le build de CoRe UI et celui du portfolio, les tests, le responsive et les démonstrations ; actualiser `AGENTS.md` et effectuer la PR.
5. Dans une étape ou branche **distincte**, mettre en place `src/app/content/`, les fichiers `.types.ts` et `.data.ts`, et externaliser progressivement Hero, Services, Projects, Method, etc.
6. **Reconcevoir Button** selon la nouvelle fiche de conception, puis concevoir Card, Tag et les autres éléments selon les besoins réels. Pas de nouveau code de composant avant discussion et validation.

Avant de reprendre, **vérifier le dépôt et l'état local communiqué par l’utilisateur** ; ne pas redemander les étapes déjà confirmées.

## 8. Méthode de collaboration avec l'utilisateur

- **Toujours répondre en français**, dans un ton clair et professionnel, sans jargon inutile ; expliquer les nouveaux concepts.
- **D'abord conception, ensuite validation, puis code** pour toute nouvelle section, composant visuel ou refonte : proposer l'architecture/API, la fiche de conception et, si pertinent, un aperçu du design ; attendre l'accord explicite avant de produire le code complet.
- Une fois la direction approuvée, avancer **progressivement**, avec des changements ciblés et de courts points de validation (build, tests, rendu desktop/mobile), plutôt que de livrer des refactorisations massives.
- Fournir les chemins exacts des fichiers à modifier et préciser si un bloc doit être **ajouté**, **remplacé** ou **conservé** ; éviter toute ambiguïté sur les sélecteurs CSS.
- Dans les blocs **PowerShell**, ajouter des commentaires `#` expliquant brièvement chaque commande. Ne pas répéter des étapes Git déjà réalisées.
- Vérifier l'état réel (`git status`, branche, PR) **avant** de demander une création de branche, un commit ou un merge. Respecter les modifications locales ; ne jamais les écraser.
- Flux Git habituel : branche par fonctionnalité, modifications, tests et contrôle visuel, commit, push, PR vers `main`, **Squash and merge** après validation. Ne pas pousser/merger à la place de l'utilisateur sans demande explicite.
- Les échanges portent autant sur **l'apprentissage Angular/architecture** que sur la livraison de fonctionnalités : expliquer les raisons des choix et les compromis.
- Lorsqu'un test échoue, diagnostiquer précisément le message avant de proposer une modification. Avec des `input.required`, initialiser l'input dans le test **avant** `fixture.detectChanges()` pour éviter `NG0950`.
- Éviter les régressions du rendu validé : comparer desktop, tablette et mobile. Le Hero a notamment nécessité un espacement supplémentaire de son illustration à environ **800px** pour éviter de chevaucher les CTA.

## 9. Checklist de fin de tâche

1. Confirmer l'état de la branche et examiner les modifications (`git status`, `git diff`).
2. Vérifier la compilation (`npm run build`).
3. Vérifier les tests (`npx ng test --no-watch`).
4. Vérifier `git diff --check`.
5. Vérifier le rendu pertinent en desktop, tablette, mobile ; tester le focus clavier si interaction.
6. Mettre à jour `/dev/ui` si CoRe UI change, et ajouter les tests nécessaires.
7. Montrer les résultats à l'utilisateur et obtenir sa validation visuelle avant commit/PR quand le design est concerné.
8. Lors d'un changement important du projet, **mettre à jour ce `AGENTS.md`** afin qu'il reste fiable.

## 10. Première action recommandée à une nouvelle IA

 > Lis `AGENTS.md`, puis inspecte `README.md`, `angular.json`, `package.json`, `src/app/app.routes.ts`, les composants concernés et l'état Git. Distingue soigneusement **architecture existante** et **architecture validée mais non encore migrée**. Résume en quelques lignes ta compréhension de CoRe. et CoRe UI, la branche active et la dernière fonctionnalité confirmée. Respecte le workflow conception → validation → implémentation et ne commence pas de refonte visuelle sans accord.
