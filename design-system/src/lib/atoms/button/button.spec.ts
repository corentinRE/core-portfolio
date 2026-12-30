import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <button coreButton type="button" variant="primary">Enregistrer</button>

    <button coreButton type="button" size="sm" disabled>Indisponible</button>

    <a coreButton variant="secondary" href="#contact"> Contact </a>
  `,
})
class ButtonTestHost {}

describe('CoRe UI Button', () => {
  it('applique la variante primary', () => {
    const fixture = TestBed.createComponent(ButtonTestHost);
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    expect(button.classList.contains('core-button--primary')).toBe(true);
  });

  it('respecte l’état désactivé natif', () => {
    const fixture = TestBed.createComponent(ButtonTestHost);
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button:disabled');

    expect(button.disabled).toBe(true);
  });

  it('conserve le comportement natif des liens', () => {
    const fixture = TestBed.createComponent(ButtonTestHost);
    fixture.detectChanges();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');

    expect(link.getAttribute('href')).toBe('#contact');
    expect(link.classList.contains('core-button--secondary')).toBe(true);
  });
});

@Component({
  imports: [Button],
  template: `
    <button coreUiButton type="button" variant="danger" [outline]="outline()" [loading]="loading()">
      Supprimer
    </button>
    <a coreUiButton href="#test" tabindex="0" [disabled]="disabled()" (click)="activate($event)">
      Voir le projet
    </a>
    <button coreButton type="button" size="lg" [disabled]="disabled()" [loading]="loading()">
      Enregistrer
    </button>
  `,
})
class ButtonCompatibilityHost {
  readonly outline = signal(false);
  readonly disabled = signal(false);
  readonly loading = signal(false);
  activations = 0;

  activate(event: Event) {
    event.preventDefault();
    this.activations++;
  }
}

describe('Compatibilité de coreButton et coreUiButton', () => {
  it('conserve les variantes, les tailles et la priorité de outline', () => {
    const fixture = TestBed.createComponent(ButtonCompatibilityHost);
    fixture.detectChanges();
    const [remove, save] = fixture.nativeElement.querySelectorAll('button');

    expect(remove.getAttribute('data-variant')).toBe('danger');
    expect(remove.classList.contains('core-button--danger')).toBe(true);
    expect(save.classList.contains('core-button--lg')).toBe(true);

    fixture.componentInstance.outline.set(true);
    fixture.detectChanges();
    expect(remove.getAttribute('data-variant')).toBe('secondary');
    expect(remove.classList.contains('core-button--secondary')).toBe(true);
    expect(remove.classList.contains('core-button--danger')).toBe(false);
  });

  it('signale le chargement puis respecte la désactivation explicite', () => {
    const fixture = TestBed.createComponent(ButtonCompatibilityHost);
    const host = fixture.componentInstance;
    host.loading.set(true);
    fixture.detectChanges();
    const [remove, save] = fixture.nativeElement.querySelectorAll('button');

    for (const button of [remove, save]) {
      expect(button.disabled).toBe(true);
      expect(button.getAttribute('aria-busy')).toBe('true');
      expect(button.querySelector('.loader[aria-hidden="true"]')).not.toBeNull();
    }
    expect(remove.textContent).toContain('Supprimer');

    host.disabled.set(true);
    host.loading.set(false);
    fixture.detectChanges();
    expect(remove.disabled).toBe(false);
    expect(remove.hasAttribute('aria-busy')).toBe(false);
    expect(save.disabled).toBe(true);
  });

  it('bloque les clics sur le lien désactivé puis rétablit sa navigation clavier', () => {
    const fixture = TestBed.createComponent(ButtonCompatibilityHost);
    const host = fixture.componentInstance;
    host.disabled.set(true);
    fixture.detectChanges();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');

    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.tabIndex).toBe(-1);
    link.click();
    expect(host.activations).toBe(0);
    const middleClick = new MouseEvent('auxclick', { button: 1, cancelable: true });
    expect(link.dispatchEvent(middleClick)).toBe(false);

    host.disabled.set(false);
    fixture.detectChanges();
    expect(link.hasAttribute('aria-disabled')).toBe(false);
    expect(link.tabIndex).toBe(0);
    expect(link.getAttribute('href')).toBe('#test');
    link.click();
    expect(host.activations).toBe(1);
  });
});
