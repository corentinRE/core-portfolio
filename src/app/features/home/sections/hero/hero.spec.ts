import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { Hero } from './hero';

describe('CoRe Portfolio Hero', () => {

  it('affiche le titre principal et les deux CTA', () => {
    const fixture = TestBed.createComponent(Hero);

    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    const heading = element.querySelector('h1');
    const links = element.querySelectorAll('a[coreButton]');

    expect(heading?.textContent)
      .toContain('Au cœur de vos');

    expect(links.length).toBe(2);

    expect(links[0].getAttribute('href'))
      .toBe('#contact');

    expect(links[1].getAttribute('href'))
      .toBe('#realisations');
  });
  it('utilise Container pour structurer le Hero', () => {
  const fixture = TestBed.createComponent(Hero);
  fixture.detectChanges();

  const element = fixture.nativeElement as HTMLElement;

  const section = element.querySelector('#accueil');
  const container = section?.querySelector('core-container');

  expect(container).not.toBeNull();

  expect(
    container?.querySelector('.hero__content')
  ).not.toBeNull();

  expect(
    container?.querySelector('.hero__visual')
  ).not.toBeNull();

  expect(
    container?.querySelectorAll('a[coreButton]').length
  ).toBe(2);
});

});