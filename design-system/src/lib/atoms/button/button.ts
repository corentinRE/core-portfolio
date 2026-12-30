import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostAttributeToken,
  Renderer2,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'button[coreButton], a[coreButton], button[coreUiButton], a[coreUiButton]',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'core-button',

    '[class.core-button--primary]': "appearance() === 'primary'",
    '[class.core-button--secondary]': "appearance() === 'secondary'",
    '[class.core-button--ghost]': "appearance() === 'ghost'",
    '[class.core-button--danger]': "appearance() === 'danger'",
    '[attr.data-variant]': 'appearance()',

    '[class.core-button--sm]': "size() === 'sm'",
    '[class.core-button--md]': "size() === 'md'",
    '[class.core-button--lg]': "size() === 'lg'",

    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.aria-disabled]': 'isLink && blocked() ? "true" : null',
    '[attr.disabled]': '!isLink && blocked() ? "" : null',
    '[attr.tabindex]': 'isLink && blocked() ? "-1" : originalTabIndex',
  },
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly outline = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly appearance = computed(() => (this.outline() ? 'secondary' : this.variant()));
  protected readonly blocked = computed(() => this.disabled() || this.loading());
  protected readonly originalTabIndex = inject(new HostAttributeToken('tabindex'), {
    optional: true,
  });

  private readonly element =
    inject<ElementRef<HTMLButtonElement | HTMLAnchorElement>>(ElementRef).nativeElement;
  protected readonly isLink = this.element.nodeName.toLowerCase() === 'a';

  constructor() {
    if (!this.isLink) return;

    // Un lien n'a pas d'état disabled natif. Intercepter aussi le clic généré par Entrée,
    // avant les gestionnaires du parent et du routeur, sans modifier la destination.
    const renderer = inject(Renderer2);
    const destroyRef = inject(DestroyRef);
    const guard = (event: Event) => {
      if (!this.blocked()) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    for (const type of ['click', 'auxclick']) {
      const unlisten = renderer.listen(this.element, type, guard, { capture: true });
      destroyRef.onDestroy(unlisten);
    }
  }
}
