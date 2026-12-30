import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { UiTab, UiTabs } from './tabs';

@Component({
  imports: [UiTabs, UiTab],
  template: ` <core-ui-tabs label="Compte">
    <core-ui-tab label="Profil">Panneau A</core-ui-tab>
    <core-ui-tab label="Sécurité">Panneau B</core-ui-tab>
  </core-ui-tabs>`,
})
class FixtureHost {}

describe('UiTabs', () => {
  it('active l’onglet suivant au clavier et déplace le focus', () => {
    const f = TestBed.createComponent(FixtureHost);
    f.detectChanges();
    const buttons = f.nativeElement.querySelectorAll('[role=tab]');
    buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    f.detectChanges();
    expect(buttons[1].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(buttons[1]);
    expect(f.nativeElement.querySelector('[role=tabpanel]:not([hidden])').textContent).toContain(
      'Panneau B',
    );
  });
});
