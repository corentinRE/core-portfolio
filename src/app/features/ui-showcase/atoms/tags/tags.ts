import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { UiBox, UiStack, UiBadge, UiChip, UiDivider, UiText, UiAvatar } from 'core-ui';

@Component({
  selector: 'app-demo-tags',
  imports: [UiBox, UiStack, UiBadge, UiChip, UiDivider, UiText, UiAvatar],
  templateUrl: './tags.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagsDemo {
  protected readonly activeTags = signal(['Angular', 'Figma']);
  protected toggleTag(tag: string, on: boolean) {
    this.activeTags.update((tags) => (on ? [...tags, tag] : tags.filter((t) => t !== tag)));
  }
}
