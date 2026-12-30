import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button, UiBox, UiStack } from 'core-ui';

@Component({
  selector: 'app-demo-button',
  imports: [Button, UiBox, UiStack],
  templateUrl: './button.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './button.scss',
})
export class ButtonDemo {}
