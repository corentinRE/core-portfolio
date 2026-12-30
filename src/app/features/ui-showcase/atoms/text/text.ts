import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiText, UiBox, UiStack, UiDivider } from 'core-ui';

@Component({
  selector: 'app-demo-text',
  imports: [UiText, UiBox, UiStack, UiDivider],
  templateUrl: './text.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextDemo {}
