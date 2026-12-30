import { Directive, ElementRef, HostAttributeToken, computed, inject } from '@angular/core';
import { FIELD_CONTEXT } from './field-context';

/** Conserve les références ARIA fournies par le parent hors du champ. */
@Directive({
  host: {
    '[attr.aria-describedby]': 'descriptionIds()',
    '[attr.aria-invalid]': 'invalid()',
  },
})
export abstract class UiFieldControl {
  protected readonly nativeControl =
    inject<ElementRef<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>>(ElementRef)
      .nativeElement;
  get value(): string {
    return this.nativeControl.value;
  }
  focus(): void {
    this.nativeControl.focus();
  }

  private readonly field = inject(FIELD_CONTEXT, { optional: true });
  private readonly description = inject(new HostAttributeToken('aria-describedby'), {
    optional: true,
  });
  private readonly initialInvalid = inject(new HostAttributeToken('aria-invalid'), {
    optional: true,
  });

  protected readonly descriptionIds = computed(() => {
    const field = this.field;
    const ids = [this.description, field?.hint() && field.hintId, field?.error() && field.errorId];
    return ids.filter(Boolean).join(' ') || null;
  });

  protected readonly invalid = computed(() => (this.field?.error() ? 'true' : this.initialInvalid));
}
