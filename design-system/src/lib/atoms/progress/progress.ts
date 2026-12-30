import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'core-ui-progress',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './progress.html',
  styleUrl: './progress.scss',
})
export class UiProgress {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly percent = computed(() => {
    const n = this.value();
    return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 0;
  });
}
