import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServiceCard } from './service-card';

describe('ServiceCard', () => {
  let fixture: ComponentFixture<ServiceCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceCard);

    // Renseigner les inputs obligatoires avant le rendu
    fixture.componentRef.setInput('number', '01');
    fixture.componentRef.setInput('title', 'Sites vitrines');
    fixture.componentRef.setInput(
      'description',
      'Création de sites web professionnels.'
    );

    // Déclencher le rendu du composant
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the service information', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(
      element.querySelector('.service-card__number')?.textContent?.trim()
    ).toBe('01');

    expect(
      element.querySelector('h3')?.textContent?.trim()
    ).toBe('Sites vitrines');

    expect(
      element.querySelector('.service-card__description')?.textContent
    ).toContain('Création de sites web professionnels.');
  });

  it('should hide the optional detail when not provided', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(
      element.querySelector('.service-card__detail')
    ).toBeNull();
  });
});