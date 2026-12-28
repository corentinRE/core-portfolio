import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { SectionHeading } from '../../../../design-system/molecules/section-heading/section-heading';
import { ServiceCard } from './service-card/service-card';
import { Container } from '../../../../design-system/layout/container/container';

@Component({
  selector: 'app-services',
  imports: [SectionHeading, ServiceCard, Container],
  templateUrl: './services.html',
  styleUrl: './services.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {}