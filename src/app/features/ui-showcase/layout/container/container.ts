import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Container, UiBox, UiStack } from 'core-ui';

@Component({
  selector: 'app-demo-container',
  imports: [Container, UiBox, UiStack],
  templateUrl: './container.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './container.scss',
})
export class ContainerDemo {}
