import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { UiBox, UiStack, UiSwitch, UiCheck, UiDivider, UiRange, UiProgress } from 'core-ui';

@Component({
  selector: 'app-demo-choices',
  imports: [UiBox, UiStack, UiSwitch, UiCheck, UiDivider, UiRange, UiProgress],
  templateUrl: './choices.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChoicesDemo {
  protected readonly progress = signal(68);
  protected readonly muted = signal(false);
}
