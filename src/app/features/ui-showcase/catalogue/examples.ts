import type { Type } from '@angular/core';
import { ButtonDemo } from '../atoms/button/button';
import { TextDemo } from '../atoms/text/text';
import { ChoicesDemo } from '../atoms/choices/choices';
import { TagsDemo } from '../atoms/tags/tags';
import { ControlsDemo } from '../atoms/controls/controls';
import { DropzoneDemo } from '../atoms/dropzone/dropzone';
import { CardDemo } from '../molecules/card/card';
import { FormDemo } from '../molecules/form/form';
import { NavigationDemo } from '../molecules/navigation/navigation';
import { AlertsDemo } from '../molecules/alerts/alerts';
import { DisclosureDemo } from '../molecules/disclosure/disclosure';
import { SectionHeadingDemo } from '../molecules/section-heading/section-heading';
import { FilesDemo } from '../organisms/files/files';
import { DialogDemo } from '../organisms/dialog/dialog';
import { BoxDemo } from '../layout/box/box';
import { ContainerDemo } from '../layout/container/container';

export const layers = ['Atomes', 'Molécules', 'Organismes', 'Mise en page'] as const;
export type Layer = (typeof layers)[number];
export interface Example {
  readonly component: Type<unknown>;
  readonly title: string;
  readonly tags: string;
  readonly imports: string;
  readonly code: string;
}

export const examples: Record<Layer, readonly Example[]> = {
  Atomes: [
    {
      component: ButtonDemo,
      title: 'Bouton',
      tags: 'button coreButton UiButton action lien',
      imports: 'Button',
      code: `<button type="button" coreButton size="md">Enregistrer</button>
<a coreButton href="#accueil" variant="secondary">Accueil</a>`,
    },
    {
      component: TextDemo,
      title: 'Typographie',
      tags: 'text titre paragraphe police label',
      imports: 'UiText, UiDivider',
      code: `<core-ui-text variant="label" tone="accent">Collection</core-ui-text>
<h2><core-ui-text variant="display">Plein air</core-ui-text></h2>
<core-ui-divider />
<core-ui-text tone="muted">Texte courant</core-ui-text>`,
    },
    {
      component: ChoicesDemo,
      title: 'Contrôles',
      tags: 'checkbox cases cocher radio switch range curseur progression',
      imports: 'UiCheck, UiSwitch, UiRange, UiProgress',
      code: `<label><input type="checkbox" coreUiSwitch /> Notifications</label>
<label><input type="checkbox" coreUiCheck /> Accepter</label>
<label><input type="radio" name="choix" coreUiCheck /> Privé</label>
<input type="range" aria-label="Volume" coreUiRange value="68" />
<core-ui-progress label="Volume" [value]="68" />`,
    },
    {
      component: TagsDemo,
      title: 'Badges, avatars & filtres',
      tags: 'badge statut étiquette puce chip',
      imports: 'UiBadge, UiAvatar, UiChip',
      code: `<core-ui-badge tone="success" dot>En ligne</core-ui-badge>
<core-ui-badge tone="warning">Brouillon</core-ui-badge>
<core-ui-chip [selected]="true">Angular</core-ui-chip>
<core-ui-avatar name="Corentin Remy" />`,
    },
    {
      component: ControlsDemo,
      title: 'Saisie native',
      tags: 'input texte text area select choix',
      imports: 'UiInput, UiTextarea, UiSelect',
      code: `<label>Adresse e-mail <input type="email" coreUiInput /></label>
<label>Langue <select coreUiSelect><option>Français</option></select></label>
<label>Message <textarea coreUiTextarea></textarea></label>`,
    },
    {
      component: DropzoneDemo,
      title: 'Fichier natif & chargement',
      tags: 'fichier squelette',
      imports: 'UiDropzone, UiSkeleton',
      code: `<input type="file" aria-label="Illustration" coreUiDropzone />
<core-ui-skeleton style="width: 65%" />`,
    },
  ],
  Molécules: [
    {
      component: CardDemo,
      title: 'Carte projet',
      tags: 'carte card profil favoris avatar statut',
      imports: 'UiCard, UiText, UiBadge, UiAvatar',
      code: `<core-ui-card variant="raised">
  <img cardMedia src="alpes.webp" alt="Les Alpes" style="width: 100%" />
  <core-ui-badge dot>En ligne</core-ui-badge>
  <h3><core-ui-text variant="title">Altitude</core-ui-text></h3>
  <core-ui-avatar cardActions name="Corentin Remy" />
  <a cardActions href="/projets">Voir le projet</a>
</core-ui-card>`,
    },
    {
      component: FormDemo,
      title: 'Champs & sélecteurs',
      tags: 'input dropdown dropbox select texte liste recherche formulaire bouton',
      imports: 'UiInput, UiField, UiSelect, UiDropdown, UiTextarea, Button',
      code: `<core-ui-field label="Nom du projet">
  <input coreUiInput required />
</core-ui-field>
<core-ui-dropdown label="Type de projet" value="web"
  [options]="[{label: 'Site web', value: 'web'}, {label: 'App', value: 'app'}]" />
<core-ui-field label="Statut">
  <select coreUiSelect><option>En ligne</option><option>En cours</option></select>
</core-ui-field>
<core-ui-field label="Description">
  <textarea coreUiTextarea></textarea>
</core-ui-field>
<button type="submit" coreUiButton>Enregistrer</button>`,
    },
    {
      component: NavigationDemo,
      title: 'Onglets & pagination',
      tags: 'tabs navigation pagination',
      imports: 'UiTabs, UiTab, UiPagination',
      code: `<core-ui-tabs label="Projet">
  <core-ui-tab label="Aperçu">Description du projet</core-ui-tab>
  <core-ui-tab label="Équipe">Crédits</core-ui-tab>
</core-ui-tabs>
<core-ui-pagination [pages]="6" />`,
    },
    {
      component: AlertsDemo,
      title: 'Messages & chargement',
      tags: 'message alerte feedback skeleton loader notification',
      imports: 'UiNotice, UiSkeleton',
      code: `<core-ui-notice heading="Projet enregistré" dismissible>
  Les modifications sont prêtes.
</core-ui-notice>
<core-ui-skeleton style="width: 70%" />`,
    },
    {
      component: DisclosureDemo,
      title: 'Accordéon',
      tags: 'disclosure accordion détails',
      imports: 'UiDisclosure',
      code: `<core-ui-disclosure label="À propos">En savoir plus</core-ui-disclosure>`,
    },
    {
      component: SectionHeadingDemo,
      title: 'Titre de section',
      tags: 'section heading titre',
      imports: 'SectionHeading',
      code: `<core-section-heading level="h3" eyebrow="À PROPOS" title="Mon parcours" />`,
    },
  ],
  Organismes: [
    {
      component: FilesDemo,
      title: 'Dépôt de fichiers',
      tags: 'dropzone dropbox file upload image pièce jointe',
      imports: 'UiFileDrop',
      code: `<core-ui-file-drop label="Illustrations" multiple
  accept="image/*,.pdf" [maxBytes]="5000000" />`,
    },
    {
      component: DialogDemo,
      title: 'Boîte de dialogue',
      tags: 'modale fenêtre dialogue',
      imports: 'UiDialog, Button',
      code: `<button coreUiButton type="button" (click)="dialog.open.set(true)">Ouvrir</button>
<core-ui-dialog #dialog heading="Projet">Détails</core-ui-dialog>`,
    },
  ],
  'Mise en page': [
    {
      component: BoxDemo,
      title: 'Boîtes & grilles',
      tags: 'box conteneur grid stack espacement',
      imports: 'UiBox, UiGrid, UiStack',
      code: `<core-ui-grid minColumn="10rem" gap="1rem">
  <core-ui-box tone="mint">Menthe</core-ui-box>
  <core-ui-box tone="dark">Encre</core-ui-box>
</core-ui-grid>
<core-ui-stack row justify="space-between">
  <span>Visites</span><strong>248</strong>
</core-ui-stack>`,
    },
    {
      component: ContainerDemo,
      title: 'Conteneur',
      tags: 'container espacement marges',
      imports: 'Container',
      code: `<core-container>Contenu centré</core-container>`,
    },
  ],
};
