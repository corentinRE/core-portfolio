import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';

export type HeadingLevel = 'h2' | 'h3';
export type HeadingAlign = 'start' | 'center';

@Component({
  selector: 'core-section-heading',
  templateUrl: './section-heading.html',
  styleUrl: './section-heading.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.core-section-heading--center]':
      "align() === 'center'",
  },
})
export class SectionHeading {
  readonly title = input.required<string>();

  readonly eyebrow = input<string>();
  readonly description = input<string>();
  readonly headingId = input<string>();

  readonly level = input<HeadingLevel>('h2');
  readonly align = input<HeadingAlign>('start');
}