import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiBox, UiGrid, UiStack, UiText } from 'core-ui';

@Component({
  selector: 'app-demo-box',
  imports: [UiBox, UiGrid, UiStack, UiText],
  templateUrl: './box.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoxDemo {
  protected readonly tones = ['mint', 'dark', 'muted', 'surface'] as const;
}
