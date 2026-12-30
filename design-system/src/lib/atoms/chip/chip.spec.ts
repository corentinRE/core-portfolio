import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { UiChip } from './chip';

describe('UiChip', () => {
  it('désactive un filtre sans perdre la sélection', () => {
    const f = TestBed.createComponent(UiChip);
    f.detectChanges();
    const button = f.nativeElement.querySelector('button');
    button.click();
    f.componentRef.setInput('disabled', true);
    f.detectChanges();
    button.click();
    expect(f.componentInstance.selected()).toBe(true);
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });
});
