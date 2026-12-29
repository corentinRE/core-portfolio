import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { SectionHeading } from './section-heading';

describe('CoRe UI SectionHeading', () => {

  it('affiche le titre obligatoire en h2 par défaut', () => {
    const fixture = TestBed.createComponent(SectionHeading);

    fixture.componentRef.setInput('title', 'Mes projets');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const heading = element.querySelector('h2');

    expect(heading?.textContent?.trim()).toBe('Mes projets');
  });

  it('permet de choisir un titre h3', () => {
    const fixture = TestBed.createComponent(SectionHeading);

    fixture.componentRef.setInput('title', 'À propos');
    fixture.componentRef.setInput('level', 'h3');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h3')).not.toBeNull();
    expect(element.querySelector('h2')).toBeNull();
  });

  it('masque les éléments facultatifs non renseignés', () => {
    const fixture = TestBed.createComponent(SectionHeading);

    fixture.componentRef.setInput('title', 'Services');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(
      element.querySelector('.section-heading__eyebrow')
    ).toBeNull();

    expect(
      element.querySelector('.section-heading__description')
    ).toBeNull();
  });

});