import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

@Component({
  selector: 'core-ui-disclosure',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './disclosure.html',
  styleUrl: './disclosure.scss',
})
export class UiDisclosure {
  readonly label = input.required<string>();
  readonly open = model(false);
}
