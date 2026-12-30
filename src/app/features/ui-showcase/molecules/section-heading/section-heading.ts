import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeading, UiStack, UiBox } from 'core-ui';

@Component({
  selector: 'app-demo-section-heading',
  imports: [SectionHeading, UiStack, UiBox],
  templateUrl: './section-heading.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeadingDemo {}
