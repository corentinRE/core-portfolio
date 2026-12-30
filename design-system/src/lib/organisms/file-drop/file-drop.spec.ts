import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { UiFileDrop } from './file-drop';

function dropFiles(host: HTMLElement, ...files: File[]): void {
  const event = new Event('drop', { cancelable: true });
  Object.defineProperty(event, 'dataTransfer', { value: { files } });
  host.querySelector('.drop')!.dispatchEvent(event);
  expect(event.defaultPrevented).toBe(true);
}

describe('UiFileDrop', () => {
  it('conserve les fichiers valides et regroupe les refus dans une alerte', () => {
    const fixture = TestBed.createComponent(UiFileDrop);
    fixture.componentRef.setInput('multiple', true);
    fixture.componentRef.setInput('maxBytes', 3);
    fixture.componentRef.setInput('accept', '.pdf');
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;
    const file = new File(['ok'], 'a.PDF');
    dropFiles(host, file, file, new File(['x'], 'a.txt'), new File(['1234'], 'b.pdf'));
    fixture.detectChanges();

    expect(fixture.componentInstance.files()).toEqual([file]);
    expect(host.querySelectorAll('[role=alert]')).toHaveLength(1);
    const alert = host.querySelector('[role=alert]')!;
    expect(alert.querySelectorAll('p')).toHaveLength(3);
    expect(alert.textContent).toContain('figure déjà dans la liste');
    expect(alert.textContent).toContain('format non accepté');
    expect(alert.textContent).toContain('dépasse la limite');
    const picker = host.querySelector('input')!;
    expect(picker.getAttribute('aria-describedby')?.split(' ')).toContain(alert.id);

    host.querySelector<HTMLButtonElement>('li button')!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.files()).toEqual([]);
    expect(host.querySelector('[role=alert]')).toBeNull();
    expect(picker.getAttribute('aria-describedby')?.split(' ')).not.toContain(alert.id);
  });

  it('bloque le dépôt, le sélecteur et le retrait en mode désactivé', () => {
    const fixture = TestBed.createComponent(UiFileDrop);
    const file = new File(['a'], 'photo.jpg');
    fixture.componentRef.setInput('files', [file]);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;
    expect(host.querySelector('input')!.disabled).toBe(true);
    const remove = host.querySelector<HTMLButtonElement>('li button')!;
    expect(remove.disabled).toBe(true);
    remove.click();
    dropFiles(host, new File(['b'], 'image.jpg'));
    fixture.detectChanges();
    expect(fixture.componentInstance.files()).toEqual([file]);
    expect(host.querySelector('[role=alert]')).toBeNull();
  });

  it('sélectionne par le champ natif et restaure le focus après retrait', () => {
    const fixture = TestBed.createComponent(UiFileDrop);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    const picker = host.querySelector('input')!;
    const file = new File(['image'], 'paysage.png');
    Object.defineProperty(picker, 'files', { value: [file] });
    picker.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(fixture.componentInstance.files()).toEqual([file]);
    const remove = host.querySelector<HTMLButtonElement>('li button')!;
    expect(remove.getAttribute('aria-label')).toBe('Retirer paysage.png');
    remove.focus();
    remove.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.files()).toEqual([]);
    expect(host.querySelector('li')).toBeNull();
    expect(document.activeElement).toBe(picker);
  });
});
