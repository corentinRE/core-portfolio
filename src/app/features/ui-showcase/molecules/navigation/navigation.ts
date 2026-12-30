import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { UiBox, UiStack, UiTabs, UiTab, UiPagination, UiText } from 'core-ui';

@Component({
  selector: 'app-demo-navigation',
  imports: [UiBox, UiStack, UiTabs, UiTab, UiPagination, UiText],
  templateUrl: './navigation.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationDemo {
  protected readonly page = signal(1);
  protected readonly projects = [
    'Altitude',
    'Estuaire',
    'Atelier',
    'Rivage',
    'Clairière',
    'Orbite',
  ];
}
