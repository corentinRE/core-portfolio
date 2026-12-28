import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';

import { Button } from '../../design-system/atoms/button/button';
import { SectionHeading } from '../../design-system/molecules/section-heading/section-heading';
import { Container } from '../../design-system/layout/container/container';
interface TokenExample {
  label: string;
  name: string;
}

@Component({
  selector: 'app-ui-showcase',
  imports: [Button, SectionHeading, Container],
  templateUrl: './ui-showcase.html',
  styleUrl: './ui-showcase.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiShowcase {
  private readonly document = inject(DOCUMENT);

  readonly colors: readonly TokenExample[] = [
    { label: 'Primary', name: '--color-primary' },
    { label: 'Primary hover', name: '--color-primary-hover' },
    { label: 'Background', name: '--color-background' },
    { label: 'Surface', name: '--color-surface' },
    { label: 'Accent', name: '--color-surface-accent' },
    { label: 'Text', name: '--color-text' },
    { label: 'Muted', name: '--color-text-muted' },
    { label: 'Border', name: '--color-border' },
  ];

  readonly textSizes: readonly TokenExample[] = [
    { label: 'XS', name: '--ds-text-xs' },
    { label: 'SM', name: '--ds-text-sm' },
    { label: 'Base', name: '--ds-text-base' },
    { label: 'LG', name: '--ds-text-lg' },
    { label: 'XL', name: '--ds-text-xl' },
    { label: '2XL', name: '--ds-text-2xl' },
    { label: '3XL', name: '--ds-text-3xl' },
    { label: '4XL', name: '--ds-text-4xl' },
  ];

  readonly spacings: readonly TokenExample[] = [
    { label: '1', name: '--ds-space-1' },
    { label: '2', name: '--ds-space-2' },
    { label: '3', name: '--ds-space-3' },
    { label: '4', name: '--ds-space-4' },
    { label: '6', name: '--ds-space-6' },
    { label: '8', name: '--ds-space-8' },
    { label: '12', name: '--ds-space-12' },
    { label: '16', name: '--ds-space-16' },
  ];

  readonly radii: readonly TokenExample[] = [
    { label: 'Small', name: '--ds-radius-sm' },
    { label: 'Medium', name: '--ds-radius-md' },
    { label: 'Large', name: '--ds-radius-lg' },
  ];

  readonly shadows: readonly TokenExample[] = [
    { label: 'Small', name: '--ds-shadow-sm' },
    { label: 'Medium', name: '--ds-shadow-md' },
    { label: 'Large', name: '--ds-shadow-lg' },
  ];

  readonly durations: readonly TokenExample[] = [
    { label: 'Fast', name: '--ds-duration-fast' },
    { label: 'Normal', name: '--ds-duration-normal' },
    { label: 'Slow', name: '--ds-duration-slow' },
  ];

  readonly tokenValues = signal<Record<string, string>>({});

  constructor() {
    afterNextRender({
      read: () => {
        const styles = this.document.defaultView?.getComputedStyle(
          this.document.documentElement
        );

        if (!styles) return;

        const tokens = [
          ...this.colors,
          ...this.textSizes,
          ...this.spacings,
          ...this.radii,
          ...this.shadows,
          ...this.durations,
        ];

        const values = Object.fromEntries(
          tokens.map((token) => [
            token.name,
            styles.getPropertyValue(token.name).trim(),
          ])
        );

        this.tokenValues.set(values);
      },
    });
  }

  valueOf(token: string): string {
    return this.tokenValues()[token] || '—';
  }
}