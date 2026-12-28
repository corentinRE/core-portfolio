import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { Button } from '../../../../design-system/atoms/button/button';
import { Container } from '../../../../design-system/layout/container/container';

@Component({
  selector: 'app-hero',
  imports: [Button, Container],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}