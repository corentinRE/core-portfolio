import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiFieldControl } from '../../foundations/field-control';

@Component({
  selector: 'select[coreUiSelect]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  styleUrl: './select.scss',
})
export class UiSelect extends UiFieldControl {}
