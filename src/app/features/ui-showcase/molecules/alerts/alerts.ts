import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { UiBox, UiStack, UiSkeleton, UiNotice, Button, UiField, UiSwitch } from 'core-ui';

@Component({
  selector: 'app-demo-alerts',
  imports: [UiBox, UiStack, UiSkeleton, UiNotice, Button, UiField, UiSwitch],
  templateUrl: './alerts.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertsDemo {
  protected readonly loading = signal(false);
  protected readonly notice = signal(true);
}
