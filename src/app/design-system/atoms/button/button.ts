import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'button[coreButton], a[coreButton]',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'core-button',

    '[class.core-button--primary]': "variant() === 'primary'",
    '[class.core-button--secondary]': "variant() === 'secondary'",
    '[class.core-button--ghost]': "variant() === 'ghost'",

    '[class.core-button--sm]': "size() === 'sm'",
    '[class.core-button--md]': "size() === 'md'",
    '[class.core-button--lg]': "size() === 'lg'",
  },
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
}