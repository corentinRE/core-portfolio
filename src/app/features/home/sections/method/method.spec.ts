import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Method } from './method';

describe('Method', () => {
  let component: Method;
  let fixture: ComponentFixture<Method>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Method],
    }).compileComponents();

    fixture = TestBed.createComponent(Method);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('utilise Container pour afficher la timeline', () => {
  const element = fixture.nativeElement as HTMLElement;

  const section = element.querySelector('#methode');
  const container = section?.querySelector('core-container');

  expect(container).not.toBeNull();

  expect(
    container?.querySelector('#method-title')
  ).not.toBeNull();

  expect(
    container?.querySelectorAll('.method__step').length
  ).toBe(4);
});
});
