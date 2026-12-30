import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'core-ui-grid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './grid.html',
  styleUrl: './grid.scss',
  host: { '[style.--ui-column]': 'minColumn()', '[style.--ui-gap]': 'gap()' },
})
export class UiGrid {
  readonly minColumn = input<string>();
  readonly gap = input<string>();
}
