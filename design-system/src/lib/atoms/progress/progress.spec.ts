import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { UiProgress } from './progress';

describe('UiProgress', () => {
  it('borne la progression et gère une valeur invalide', () => {
    const f = TestBed.createComponent(UiProgress);
    f.componentRef.setInput('label', 'Volume');
    for (const [value, result] of [
      [110, 100],
      [-1, 0],
      [Number.NaN, 0],
      [42.2, 42],
    ]) {
      f.componentRef.setInput('value', value);
      f.detectChanges();
      expect(f.nativeElement.querySelector('progress').value).toBe(result);
    }
  });
});
