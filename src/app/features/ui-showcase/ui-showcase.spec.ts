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
    expect(element.querySelector('core-container .showcase__container-content')).not.toBeNull();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('Catalogue Atomic Design', () => {
  it('filtre les niveaux et conserve le projet partagé entre la carte et son aperçu', async () => {
    const fixture = TestBed.createComponent(UiShowcase);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('.filters button'));
    const choose = (label: string) => {
      buttons.find((button) => button.textContent?.trim() === label)!.click();
      fixture.detectChanges();
    };
    expect(root.querySelectorAll('[data-layer]')).toHaveLength(4);
    choose('Molécules');
    const field = root.querySelector<HTMLInputElement>('app-demo-form input[coreUiInput]')!;
    field.value = 'Nouvelle carte';
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(root.querySelector('app-demo-card')?.textContent).toContain('Nouvelle carte');
    choose('Organismes');
    expect(root.querySelector('app-demo-card')).toBeNull();
    expect(root.querySelector('app-demo-dialog')?.textContent).toContain('Nouvelle carte');
    choose('Tout');
    const search = root.querySelector<HTMLInputElement>('input[type=search]')!;
    search.value = 'UiDropdown';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(root.querySelectorAll('.samples article')).toHaveLength(1);
    expect(root.querySelector('core-ui-dropdown input[coreUiInput]')).toBeTruthy();
  });
});
