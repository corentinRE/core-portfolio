import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import type { UiTone } from '../../foundations/tone';
@Component({
  selector: 'core-ui-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './badge.html',
  styleUrl: './badge.scss',
  host: { '[attr.data-tone]': 'tone()', '[attr.data-dot]': 'dot()' },
})
export class UiBadge {
  readonly tone = input<UiTone>('success');
  readonly dot = input(false, { transform: booleanAttribute });
}
