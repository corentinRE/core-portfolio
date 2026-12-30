import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiFieldControl } from '../../foundations/field-control';

@Component({
  selector: 'input[coreUiInput]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  styleUrl: './input.scss',
})
export class UiInput extends UiFieldControl {}
