import { ChangeDetectionStrategy, Component, input, model, booleanAttribute } from '@angular/core';

@Component({
  selector: 'core-ui-chip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './chip.html',
  styleUrl: './chip.scss',
})
export class UiChip {
  readonly selected = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  protected toggle() {
    this.selected.update((x) => !x);
  }
}
