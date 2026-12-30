import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiFieldControl } from '../../foundations/field-control';

@Component({
  selector: 'textarea[coreUiTextarea]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  styleUrl: './textarea.scss',
})
export class UiTextarea extends UiFieldControl {}
