import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projects } from './projects';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('utilise Container pour afficher ses projets', () => {
  const element = fixture.nativeElement as HTMLElement;

  const section = element.querySelector('#realisations');
  const container = section?.querySelector('core-container');

  expect(container).not.toBeNull();

  expect(
    container?.querySelector('core-section-heading')
  ).not.toBeNull();

  expect(
    container?.querySelectorAll('app-project-card').length
  ).toBe(3);
});
});
