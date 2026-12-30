# CoRe UI

La bibliothèque Angular se trouve dans `design-system/`. Le portfolio et le catalogue de démonstration sont deux pages de la même application. Les deux utilisent les exports de `core-ui` définis dans `design-system/src/public-api.ts`.

## Où ranger un composant ?

| Dossier sous `src/lib/` | Responsabilité | Exemples |
| --- | --- | --- |
| `foundations/` | Contrats internes, types et mixins partagés | `FIELD_CONTEXT`, `UiTone`, styles de contrôle et de message |
| `atoms/` | Une action, une donnée ou un contrôle élémentaire | Button, avatar, badge, cases à cocher, puce, séparateur, sélecteur de fichier natif, saisie, progression, curseur, liste native, squelette, interrupteur, texte et zone multiligne |
| `molecules/` | Éléments associés pour une fonction précise | Carte, panneau dépliable, liste filtrable, champ avec label et erreur, message, pagination, titre de section et onglets |
| `organisms/` | Interactions coordonnées entre plusieurs parties | Boîte de dialogue, dépôt de fichiers avec validation, liste et retrait |
| `layout/` | Dimensionnement et placement du contenu projeté | Container, Box, Grid et Stack |

Les primitives publiques sont dans `design-system/styles/_primitives.scss`. Le build les copie vers `dist/core-ui/styles/`. Le thème de marque, les polices et les rôles sémantiques restent dans l’application, en particulier `src/styles/themes/_core.scss`.

**Exemple de composition.** L’atome UiInput gère la saisie native. La molécule UiDropdown utilise UiInput et lui ajoute une liste filtrable navigable au clavier. UiField fournit un contexte facultatif aux atomes pour relier chaque contrôle à son aide et à ses erreurs. Un atome peut ainsi rester autonome. UiFileDrop associe la zone de dépôt, la molécule UiNotice et une liste interne de fichiers. Le navigateur conserve les fichiers localement jusqu’à la prise en charge par l’application.

## Dépendances

- Les fondations sont indépendantes des composants. Les atomes et la mise en page utilisent les fondations.
- Les molécules peuvent assembler les atomes et les composants de mise en page. Les organismes peuvent utiliser tous les niveaux précédents.
- Dans la bibliothèque, importer directement la classe nécessaire par chemin relatif. Les applications passent par `core-ui`.
- Les sections de la page d’accueil, leurs données métier et les exemples restent dans `src/app/features/`. La page `ui-showcase` compose le catalogue et les fondations. Les fichiers `home.html` et `ui-showcase.html` portent la mise en page des écrans.
- `npm run check:atomic` vérifie les imports TypeScript et Sass entre niveaux ainsi que les imports internes depuis l’application.

## Utilisation

```ts
import { Button, UiCard, UiField, UiInput, UiStack } from 'core-ui';
```

Ajouter ces cinq classes dans les `imports` du composant Angular.

```html
<core-ui-card variant="raised">
  <core-ui-stack>
    <h2>Mon projet</h2>
    <core-ui-field label="Nom" hint="40 caractères maximum">
      <input coreUiInput maxlength="40" />
    </core-ui-field>
  </core-ui-stack>
  <button coreButton cardActions type="button">Enregistrer</button>
</core-ui-card>
```

Les imports `Button` et `UiButton` désignent la même classe. Les deux attributs `coreButton` et `coreUiButton` sont conservés pour les écrans existants. Pour les nouveaux écrans, utiliser `Button` et `coreButton`.

## Ajouter ou modifier une démonstration

1. Placer les sources et le test du composant dans son dossier. N’exporter que son API publique dans `src/public-api.ts`.
2. Créer l’exemple sous `src/app/features/ui-showcase/<niveau>/` à la racine du dépôt. Les états de la carte, du formulaire et de la fenêtre d’aperçu sont partagés via `shared/demo-project.ts`, limité au catalogue.
3. Référencer l’exemple dans `catalogue/examples.ts` avec son titre, ses mots-clés, ses imports et son extrait de code.
4. Vérifier la recherche et la navigation au clavier sur `/dev/ui`.

## Commandes depuis la racine du dépôt

```sh
npm install
npm run check:atomic
npm run build -- core-ui
npm test -- core-ui --watch=false
npm run build -- core-portfolio
npm test -- core-portfolio --watch=false
npm start
```

Pour développer la bibliothèque en continu, lancer `npm run build -- core-ui --watch --configuration development` dans un second terminal. La configuration TypeScript de l’application résout `core-ui` vers `dist/core-ui`.
