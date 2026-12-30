import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  numberAttribute,
  output,
  signal,
} from '@angular/core';
import { UiNotice } from '../../molecules/notice/notice';

let nextFileDropId = 0;
const formatSize = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });

function fileSize(bytes: number): string {
  if (bytes < 1000) return bytes + ' o';
  if (bytes < 1000000) return formatSize.format(bytes / 1000) + ' ko';
  return formatSize.format(bytes / 1000000) + ' Mo';
}

function matches(file: File, types: readonly string[]): boolean {
  const name = file.name.toLowerCase();
  const mime = file.type.toLowerCase();
  return (
    !types.length ||
    types.some((type) => {
      if (type.startsWith('.')) return name.endsWith(type);
      if (type.endsWith('/*')) return mime.startsWith(type.slice(0, -1));
      return mime === type;
    })
  );
}

@Component({
  selector: 'core-ui-selected-files',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './selected-files.html',
  styleUrl: './selected-files.scss',
  host: { 'aria-live': 'polite' },
})
class SelectedFiles {
  readonly files = input.required<readonly File[]>();
  readonly disabled = input(false);
  readonly removeAt = output<number>();
  protected readonly size = fileSize;
}

@Component({
  selector: 'core-ui-file-drop',
  imports: [SelectedFiles, UiNotice],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './file-drop.html',
  styleUrl: './file-drop.scss',
})
export class UiFileDrop {
  readonly label = input('Ajouter un fichier');
  readonly accept = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly multiple = input(false, { transform: booleanAttribute });
  /** Limite par fichier, en octets. Zéro désactive la limite. */
  readonly maxBytes = input(0, { transform: numberAttribute });
  readonly files = model<File[]>([]);

  protected readonly id = 'core-ui-file-drop-' + ++nextFileDropId;
  protected readonly dragging = signal(false);
  protected readonly errors = signal<string[]>([]);
  protected readonly types = computed(() =>
    this.accept()
      .split(',')
      .map((type) => type.trim().toLowerCase())
      .filter(Boolean),
  );

  protected readonly size = fileSize;

  protected dragOver(event: DragEvent): void {
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = this.disabled() ? 'none' : 'copy';
    this.dragging.set(!this.disabled());
  }

  protected drop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    this.add(event.dataTransfer?.files);
  }

  protected add(incoming: FileList | null | undefined): void {
    if (this.disabled() || !incoming?.length) return;
    if (!this.multiple() && incoming.length > 1) {
      this.errors.set(['Déposez un seul fichier à la fois.']);
      return;
    }
    const files = this.multiple() ? [...this.files()] : [];
    const previousCount = files.length;
    const errors: string[] = [];
    for (const file of Array.from(incoming)) {
      if (!matches(file, this.types())) {
        errors.push(file.name + ' — format non accepté.');
      } else if (this.maxBytes() > 0 && file.size > this.maxBytes()) {
        errors.push(file.name + ' dépasse la limite de ' + this.size(this.maxBytes()) + '.');
      } else if (
        files.some(
          (f) =>
            f.name === file.name && f.size === file.size && f.lastModified === file.lastModified,
        )
      ) {
        errors.push(file.name + ' figure déjà dans la liste.');
      } else {
        files.push(file);
      }
    }
    this.errors.set(errors);
    if (files.length > previousCount) this.files.set(files);
  }

  protected remove(index: number, picker: HTMLInputElement): void {
    if (this.disabled()) return;
    this.files.update((files) => files.filter((_, i) => i !== index));
    this.errors.set([]);
    picker.focus();
  }
}
