import { NgComponentOutlet } from '@angular/common';
import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { Button, UiStack, UiDialog, UiText, UiBox } from 'core-ui';
import { DemoProject } from '../shared/demo-project';
import { Landscape } from '../shared/landscape';
import { examples, layers, type Layer, type Example } from './examples';

@Component({
  selector: 'app-component-catalogue',
  imports: [NgComponentOutlet, Button, UiStack, UiText, UiDialog, UiBox, Landscape],
  providers: [DemoProject],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComponentCatalogue {
  protected readonly project = inject(DemoProject);
  protected readonly groups = ['Tout', ...layers] as const;
  protected readonly group = signal<'Tout' | Layer>('Tout');
  protected readonly query = signal('');
  protected readonly filtered = computed(() => {
    const term = fold(this.query().replace(/^core-ui-|^coreui|^ui/i, ''));
    return layers
      .filter((layer) => this.group() === 'Tout' || this.group() === layer)
      .map((layer) => ({
        layer,
        items: examples[layer].filter((item) =>
          fold([item.title, item.tags, item.imports, layer].join(' ')).includes(term),
        ),
      }))
      .filter((group) => group.items.length > 0);
  });
  protected readonly code = signal<Example | null>(null);
  protected readonly copyLabel = signal('Copier');
  protected async copy(pre: HTMLElement) {
    try {
      await navigator.clipboard.writeText(pre.innerText);
      this.copyLabel.set('Copié');
    } catch {
      const selection = pre.ownerDocument.getSelection();
      selection?.selectAllChildren(pre);
      this.copyLabel.set('Sélectionné — Ctrl/Cmd + C');
    }
  }
}
function fold(s: string) {
  return s.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}
