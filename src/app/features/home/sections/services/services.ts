import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { SectionHeading } from '../../../../design-system/molecules/section-heading/section-heading';
import { ServiceCard } from './service-card/service-card';

@Component({
  selector: 'app-services',
  imports: [SectionHeading, ServiceCard],
  templateUrl: './services.html',
  styleUrl: './services.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {}