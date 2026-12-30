import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiFieldControl } from '../../foundations/field-control';

@Component({
  selector: 'input[type=range][coreUiRange]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  styleUrl: './range.scss',
})
export class UiRange extends UiFieldControl {
  get valueAsNumber(): number {
    return Number(this.value);
  }
}
