import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

@Component({
  selector: 'core-ui-pagination',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class UiPagination {
  readonly label = input('Pagination');
  readonly pages = input.required<number>();
  readonly page = model(1);

  protected readonly total = computed(() => {
    const count = this.pages();
    return Number.isSafeInteger(count) && count > 0 ? count : 1;
  });
  protected readonly current = computed(() => {
    const index = this.page();
    return Number.isSafeInteger(index) ? Math.min(this.total(), Math.max(1, index)) : 1;
  });
  protected readonly visible = computed(() => {
    const count = Math.min(5, this.total());
    const start = Math.max(1, Math.min(this.current() - 2, this.total() - count + 1));
    return Array.from({ length: count }, (_, i) => start + i);
  });
}
