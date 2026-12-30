import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'core-ui-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './card.html',
  styleUrl: './card.scss',
  host: { '[attr.data-variant]': 'variant()', '[attr.data-compact]': 'compact()' },
})
export class UiCard {
  readonly variant = input<'outline' | 'raised' | 'soft'>('outline');
  readonly compact = input(false, { transform: booleanAttribute });
  readonly horizontal = input(false, { transform: booleanAttribute });
}
