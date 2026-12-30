import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiBox, UiStack, Button, UiText } from 'core-ui';
import { DemoProject } from '../../shared/demo-project';

@Component({
  selector: 'app-demo-dialog',
  imports: [UiBox, UiStack, Button, UiText],
  templateUrl: './dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogDemo {
  protected readonly project = inject(DemoProject);
}
