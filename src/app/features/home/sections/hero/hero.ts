import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { Button } from 'core-ui';
import { Container } from 'core-ui';

@Component({
  selector: 'app-hero',
  imports: [Button, Container],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}