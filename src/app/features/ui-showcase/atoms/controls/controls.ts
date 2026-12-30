import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiBox, UiStack, UiInput, UiTextarea, UiSelect } from 'core-ui';

@Component({
  selector: 'app-demo-controls',
  imports: [UiBox, UiStack, UiInput, UiTextarea, UiSelect],
  templateUrl: './controls.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlsDemo {}
