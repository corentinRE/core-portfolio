import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'core-ui-divider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './divider.html',
  styleUrl: './divider.scss',
  host: { role: 'separator' },
})
export class UiDivider {}
