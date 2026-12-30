import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'core-ui-text',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text.html',
  styleUrl: './text.scss',
  host: { '[attr.data-variant]': 'variant()', '[attr.data-tone]': 'tone()' },
})
export class UiText {
  readonly variant = input<'display' | 'title' | 'lead' | 'body' | 'caption' | 'label' | 'code'>(
    'body',
  );
  readonly tone = input<'inherit' | 'muted' | 'accent'>('inherit');
}
