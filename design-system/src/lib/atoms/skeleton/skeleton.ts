import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'core-ui-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skeleton.html',
  styleUrl: './skeleton.scss',
  host: { 'aria-hidden': 'true' },
})
export class UiSkeleton {}
