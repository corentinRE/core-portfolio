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

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
