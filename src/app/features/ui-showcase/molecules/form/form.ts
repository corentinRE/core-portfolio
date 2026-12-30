import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  UiBox,
  UiStack,
  UiGrid,
  UiField,
  UiDropdown,
  UiInput,
  UiTextarea,
  UiSelect,
  Button,
} from 'core-ui';
import { DemoProject } from '../../shared/demo-project';

@Component({
  selector: 'app-demo-form',
  imports: [UiBox, UiStack, UiGrid, UiField, UiDropdown, UiInput, UiTextarea, UiSelect, Button],
  templateUrl: './form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './form.scss',
})
export class FormDemo {
  protected readonly project = inject(DemoProject);
}
