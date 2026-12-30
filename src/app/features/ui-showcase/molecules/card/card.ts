import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiCard, UiAvatar, UiBadge, UiText, UiStack } from 'core-ui';
import { DemoProject } from '../../shared/demo-project';
import { Landscape } from '../../shared/landscape';

@Component({
  selector: 'app-demo-card',
  imports: [UiCard, UiAvatar, UiBadge, UiText, UiStack, Landscape],
  templateUrl: './card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './card.scss',
})
export class CardDemo {
  protected readonly project = inject(DemoProject);
}
