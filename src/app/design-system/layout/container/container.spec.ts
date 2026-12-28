import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Container } from './container';

@Component({
  selector: 'app-test-container-host',
  standalone: true,
  imports: [Container],
  template: `
    <core-container>
      <h2>Contenu projeté</h2>
      <p>Un paragraphe de démonstration.</p>
    </core-container>
  `,
})
class TestContainerHost {}

describe('CoRe UI Container', () => {
  it('projette le contenu fourni par le parent', () => {
    const fixture = TestBed.createComponent(TestContainerHost);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const container = element.querySelector('core-container');

    expect(container).not.toBeNull();

    expect(
      container?.querySelector('h2')?.textContent?.trim()
    ).toBe('Contenu projeté');

    expect(
      container?.querySelector('p')?.textContent?.trim()
    ).toBe('Un paragraphe de démonstration.');
  });

  it('ne crée pas de wrapper HTML supplémentaire', () => {
    const fixture = TestBed.createComponent(TestContainerHost);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const container = element.querySelector('core-container');

    expect(container?.children.length).toBe(2);
    expect(container?.firstElementChild?.tagName).toBe('H2');
  });
});