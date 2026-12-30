import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiFieldControl } from '../../foundations/field-control';

@Component({
  selector: 'input[type=checkbox][coreUiSwitch]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'switch' },
  template: '',
  styleUrl: './switch.scss',
})
export class UiSwitch extends UiFieldControl {}
