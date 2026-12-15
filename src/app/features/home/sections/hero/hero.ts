import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { Button } from '../../../../design-system/atoms/button/button';

@Component({
  selector: 'app-hero',
  imports: [Button],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}