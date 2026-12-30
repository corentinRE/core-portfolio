import { ChangeDetectionStrategy, Component, input, computed, signal } from '@angular/core';

@Component({
  selector: 'core-ui-avatar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
  host: { role: 'img', '[attr.aria-label]': 'name()', '[attr.data-size]': 'size()' },
})
export class UiAvatar {
  readonly name = input.required<string>();
  readonly src = input('');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  protected readonly failed = signal('');
  protected readonly initials = computed(() => {
    const words = this.name().trim().split(/\s+/);
    const selected = words.length > 1 ? [words[0], words[words.length - 1]] : words;
    return (
      selected
        .map((word) => Array.from(word)[0])
        .join('')
        .toLocaleUpperCase() || '?'
    );
  });
}
