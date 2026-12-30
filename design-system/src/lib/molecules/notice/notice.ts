import { ChangeDetectionStrategy, Component, booleanAttribute, input, model } from '@angular/core';
import type { UiTone } from '../../foundations/tone';
@Component({
  selector: 'core-ui-notice',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './notice.html',
  styleUrl: './notice.scss',
  host: {
    '[attr.data-tone]': 'tone()',
    '[hidden]': '!visible()',
    '[attr.role]': "tone()==='danger'?'alert':'status'",
  },
})
export class UiNotice {
  readonly tone = input<UiTone>('success');
  readonly heading = input('');
  readonly dismissible = input(false, { transform: booleanAttribute });
  readonly visible = model(true);
}
