import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { UiDropdown } from './dropdown';

describe('UiDropdown', () => {
  it('filtre sans accents et ignore les choix indisponibles', () => {
    const f = TestBed.createComponent(UiDropdown);
    f.componentRef.setInput('options', [
      { label: 'Édition', value: 'a', disabled: true },
      { label: 'Éducation', value: 'b' },
      { label: 'Livre', value: 'c' },
    ]);
    f.detectChanges();
    const input: HTMLInputElement = f.nativeElement.querySelector('input');
    input.value = 'ed';
    input.dispatchEvent(new Event('input'));
    f.detectChanges();
    expect(f.nativeElement.querySelectorAll('[role=option]')).toHaveLength(2);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    f.detectChanges();
    expect(f.componentInstance.value()).toBe('b');
    expect(input.value).toBe('Éducation');
    input.click();
    f.detectChanges();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    f.detectChanges();
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(input.value).toBe('Éducation');
  });
});
