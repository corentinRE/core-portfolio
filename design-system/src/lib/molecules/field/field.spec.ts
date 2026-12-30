import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { UiField } from './field';
import { UiInput } from '../../atoms/input/input';

@Component({
  imports: [UiField, UiInput],
  template: `
    <core-ui-field label="Nom" hint="20 caractères" [error]="error()">
      <input coreUiInput />
    </core-ui-field>
  `,
})
class FixtureHost {
  readonly error = signal('');
}

describe('UiField', () => {
  it('associe le message d’erreur au champ concerné', () => {
    const f = TestBed.createComponent(FixtureHost);
    f.detectChanges();
    const input: HTMLInputElement = f.nativeElement.querySelector('input');
    expect(input.labels?.[0]?.textContent).toContain('Nom');
    f.componentInstance.error.set('Champ requis');
    f.detectChanges();
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const error = f.nativeElement.querySelector('.error');
    expect(input.getAttribute('aria-describedby')?.split(' ')).toContain(error.id);
    f.componentInstance.error.set('');
    f.detectChanges();
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });
});
