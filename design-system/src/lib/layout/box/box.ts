import { ChangeDetectionStrategy, Component, input, booleanAttribute } from '@angular/core';

@Component({
  selector: 'core-ui-box',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './box.html',
  styleUrl: './box.scss',
  host: {
    '[attr.data-tone]': 'tone()',
    '[attr.data-compact]': 'compact()',
    '[attr.data-dashed]': 'dashed()',
  },
})
export class UiBox {
  readonly compact = input(false, { transform: booleanAttribute });
  readonly dashed = input(false, { transform: booleanAttribute });
  readonly tone = input<'surface' | 'mint' | 'muted' | 'dark'>('surface');
}
