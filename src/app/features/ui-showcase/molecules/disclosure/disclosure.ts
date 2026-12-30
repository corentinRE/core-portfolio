import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiBox, UiStack, UiDisclosure } from 'core-ui';

@Component({
  selector: 'app-demo-disclosure',
  imports: [UiBox, UiStack, UiDisclosure],
  templateUrl: './disclosure.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DisclosureDemo {}
