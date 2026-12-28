import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Services } from './services';

describe('Services', () => {
  let component: Services;
  let fixture: ComponentFixture<Services>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Services],
    }).compileComponents();

    fixture = TestBed.createComponent(Services);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('utilise Container pour structurer son contenu', () => {
  const element = fixture.nativeElement as HTMLElement;

  const section = element.querySelector('#services');
  const container = section?.querySelector('core-container');

  expect(container).not.toBeNull();
  expect(container?.querySelector('core-section-heading'))
    .not.toBeNull();

  expect(
    container?.querySelectorAll('app-service-card').length
  ).toBe(2);
});
});
