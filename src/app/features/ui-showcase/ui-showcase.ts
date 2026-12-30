import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Foundations } from './foundations/foundations';
import { ComponentCatalogue } from './catalogue/catalogue';

@Component({
  selector: 'app-ui-showcase',
  imports: [Foundations, ComponentCatalogue],
  templateUrl: './ui-showcase.html',
  styleUrl: './ui-showcase.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiShowcase {}
