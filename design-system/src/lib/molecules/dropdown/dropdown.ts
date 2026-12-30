import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  linkedSignal,
  model,
  viewChild,
} from '@angular/core';
import { UiInput } from '../../atoms/input/input';

export interface UiDropdownOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

let nextDropdownId = 0;

function normalizeLabel(label: string): string {
  return label.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

@Component({
  selector: 'core-ui-dropdown',
  standalone: true,
  imports: [UiInput],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dropdown.html',
  styleUrl: './dropdown.scss',
})
export class UiDropdown {
  readonly label = input('Sélection');
  readonly placeholder = input('Choisir une option');
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Les valeurs doivent être uniques. La chaîne vide représente une sélection vide. */
  readonly options = input.required<readonly UiDropdownOption[]>();
  readonly value = model<string>('');

  protected readonly id = 'core-ui-dropdown-' + ++nextDropdownId;
  protected readonly selected = computed(() =>
    this.options().find((item) => item.value === this.value()),
  );
  // La recherche reste locale. Seule une sélection explicite change la valeur.
  protected readonly query = linkedSignal<boolean, string | null>({
    source: this.disabled,
    computation: () => null,
  });
  protected readonly expanded = computed(() => this.query() !== null);
  protected readonly filtered = computed(() => {
    const term = normalizeLabel(this.query() ?? '');
    return term
      ? this.options().filter((item) => normalizeLabel(item.label).includes(term))
      : this.options();
  });
  protected readonly active = linkedSignal(() => {
    const items = this.filtered();
    const current = this.query()
      ? -1
      : items.findIndex((item) => !item.disabled && item.value === this.value());
    return current === -1 ? items.findIndex((item) => !item.disabled) : current;
  });
  private readonly menu = viewChild<ElementRef<HTMLElement>>('menu');

  constructor() {
    afterRenderEffect(() => {
      const list = this.menu()?.nativeElement;
      const row = list?.children.item(this.active()) as HTMLElement | null;
      if (!list || !row) return;
      if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
      const bottom = row.offsetTop + row.offsetHeight;
      if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
    });
  }

  protected selectText(event: FocusEvent): void {
    if (event.currentTarget instanceof HTMLInputElement) event.currentTarget.select();
  }

  protected open(): void {
    if (!this.disabled() && !this.expanded()) this.query.set('');
  }

  protected choose(item: UiDropdownOption): void {
    if (item.disabled || this.disabled()) return;
    this.value.set(item.value);
    this.query.set(null);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.isComposing || this.disabled() || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    if (key === 'Escape' && this.expanded()) {
      event.preventDefault();
      event.stopPropagation();
      this.query.set(null);
      return;
    }
    if (key === 'Enter' && this.expanded()) {
      event.preventDefault();
      const item = this.filtered()[this.active()];
      if (item) this.choose(item);
      return;
    }
    if (
      key !== 'ArrowDown' &&
      key !== 'ArrowUp' &&
      !(this.expanded() && (key === 'Home' || key === 'End'))
    )
      return;

    event.preventDefault();
    const wasOpen = this.expanded();
    this.open();
    const rows = this.filtered();
    const step = key === 'ArrowUp' || key === 'End' ? -1 : 1;
    let index = this.active();
    if (key === 'Home' || key === 'End' || (!wasOpen && !this.selected())) {
      index = step === 1 ? -1 : rows.length;
    }
    for (let count = 0; count < rows.length; count++) {
      index = (index + step + rows.length) % rows.length;
      if (!rows[index]?.disabled) {
        this.active.set(index);
        return;
      }
    }
  }
}
