import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { UiPagination } from './pagination';

describe('UiPagination', () => {
  it('respecte les limites de pagination', () => {
    const f = TestBed.createComponent(UiPagination);
    f.componentRef.setInput('pages', 2);
    f.detectChanges();
    const previous = f.nativeElement.querySelector('button:first-child');
    const next = f.nativeElement.querySelector('button:last-child');
    expect(previous.disabled).toBe(true);
    next.click();
    f.detectChanges();
    expect(next.disabled).toBe(true);
    expect(f.componentInstance.page()).toBe(2);
  });
});
