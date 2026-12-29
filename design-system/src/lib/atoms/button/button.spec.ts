import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <button coreButton type="button" variant="primary">
      Enregistrer
    </button>

    <button coreButton type="button" size="sm" disabled>
      Indisponible
    </button>

    <a coreButton variant="secondary" href="#contact">
      Contact
    </a>
  `,
})
class ButtonTestHost {}

describe('CoRe UI Button', () => {
  it('applique la variante primary', () => {
    const fixture = TestBed.createComponent(ButtonTestHost);
    fixture.detectChanges();

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button');

    expect(
      button.classList.contains('core-button--primary')
    ).toBe(true);
  });

  it('respecte l’état désactivé natif', () => {
    const fixture = TestBed.createComponent(ButtonTestHost);
    fixture.detectChanges();

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button:disabled');

    expect(button.disabled).toBe(true);
  });

  it('conserve le comportement natif des liens', () => {
    const fixture = TestBed.createComponent(ButtonTestHost);
    fixture.detectChanges();

    const link: HTMLAnchorElement =
      fixture.nativeElement.querySelector('a');

    expect(link.getAttribute('href')).toBe('#contact');
    expect(
      link.classList.contains('core-button--secondary')
    ).toBe(true);
  });
});