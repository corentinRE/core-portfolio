import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiFieldControl } from '../../foundations/field-control';

@Component({
  selector: 'input[type=checkbox][coreUiCheck],input[type=radio][coreUiCheck]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  styleUrl: './check.scss',
})
export class UiCheck extends UiFieldControl {}
