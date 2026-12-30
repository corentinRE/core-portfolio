import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  contentChildren,
  inject,
  input,
  model,
  viewChildren,
} from '@angular/core';

let nextTabId = 0;

@Component({
  selector: 'core-ui-tabs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
})
export class UiTabs {
  readonly label = input('Onglets');
  readonly selectedIndex = model(0);
  readonly tabs = contentChildren(UiTab);
  readonly current = computed(() => {
    const index = this.selectedIndex();
    return Number.isInteger(index) && index >= 0 && index < this.tabs().length ? index : 0;
  });

  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  protected navigate(event: KeyboardEvent, index: number): void {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const count = this.tabs().length;
    let target: number;
    switch (event.key) {
      case 'ArrowLeft':
        target = (index + count - 1) % count;
        break;
      case 'ArrowRight':
        target = (index + 1) % count;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.selectedIndex.set(target);
    this.buttons()[target]?.nativeElement.focus();
  }
}

@Component({
  selector: 'core-ui-tab',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tab.html',
  styleUrl: './tab.scss',
  host: {
    role: 'tabpanel',
    tabindex: '0',
    '[id]': 'panelId',
    '[attr.aria-labelledby]': 'buttonId',
    '[hidden]': '!active()',
  },
})
export class UiTab {
  readonly label = input.required<string>();
  readonly panelId = 'core-ui-panel-' + nextTabId++;
  readonly buttonId = this.panelId + '-tab';

  private readonly group = inject(UiTabs);
  protected readonly active = computed<boolean>(
    () => this.group.tabs()[this.group.current()] === this,
  );
}
