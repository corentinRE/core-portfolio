import { ChangeDetectionStrategy, Component, input, booleanAttribute } from '@angular/core';

@Component({
  selector: 'core-ui-stack',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stack.html',
  styleUrl: './stack.scss',
  host: {
    '[attr.data-row]': 'row()',
    '[style.--ui-gap]': 'gap()',
    '[style.align-items]': 'align()',
    '[style.justify-content]': 'justify()',
  },
})
export class UiStack {
  readonly row = input(false, { transform: booleanAttribute });
  readonly gap = input<string>();
  readonly align = input<'stretch' | 'center' | 'start' | 'end' | 'baseline'>();
  readonly justify = input<'start' | 'center' | 'end' | 'space-between'>();
}
