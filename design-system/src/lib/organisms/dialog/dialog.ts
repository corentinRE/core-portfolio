import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  input,
  model,
  viewChild,
} from '@angular/core';
import { Button } from '../../atoms/button/button';
import { UiStack } from '../../layout/stack/stack';

@Component({
  selector: 'core-ui-dialog',
  standalone: true,
  imports: [Button, UiStack],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
})
export class UiDialog {
  readonly heading = input.required<string>();
  readonly open = model(false);
  private readonly panel = viewChild.required<ElementRef<HTMLDialogElement>>('panel');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.panel().nativeElement;
      if (this.open()) {
        if (!dialog.open && dialog.isConnected) dialog.showModal();
      } else if (dialog.open) {
        dialog.close();
      }
    });
  }

  protected syncClose(): void {
    // L'événement natif peut arriver après une réouverture.
    if (!this.panel().nativeElement.open) this.open.set(false);
  }
}
