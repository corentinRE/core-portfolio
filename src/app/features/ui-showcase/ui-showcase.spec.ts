import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiShowcase } from './ui-showcase';

describe('UiShowcase', () => {
  let component: UiShowcase;
  let fixture: ComponentFixture<UiShowcase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiShowcase],
    }).compileComponents();

    fixture = TestBed.createComponent(UiShowcase);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });
  it('should document foundations and existing components', () => {
  const element = fixture.nativeElement as HTMLElement;

  expect(element.querySelector('#colors')).toBeTruthy();
  expect(element.querySelector('#typography')).toBeTruthy();
  expect(element.querySelector('#spacing')).toBeTruthy();
  expect(element.querySelector('#effects')).toBeTruthy();
  expect(element.querySelector('#motion')).toBeTruthy();

  expect(element.querySelectorAll('.showcase__color').length).toBe(8);
  expect(element.querySelectorAll('.showcase__spacing-row').length).toBe(8);

  expect(element.querySelectorAll('[coreButton]').length).toBe(8);
  expect(element.querySelectorAll('core-section-heading').length).toBe(2);
  expect(
  element.querySelector('core-container .showcase__container-content')
).not.toBeNull();
});

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
