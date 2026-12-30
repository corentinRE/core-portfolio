import { Injectable, signal, computed } from '@angular/core';

/** Seules les démos carte, formulaire et dialogue partagent cet état, limité au catalogue. */
@Injectable()
export class DemoProject {
  readonly name = signal('Altitude');
  readonly description = signal('Des itinéraires de randonnée à explorer dans les Alpes.');
  readonly types = [
    { label: 'Application web', value: 'web' },
    { label: 'Application mobile', value: 'mobile' },
    { label: 'Site vitrine', value: 'site' },
    { label: 'Édition', value: 'edition' },
  ];
  readonly type = signal('web');
  readonly typeName = computed(() => this.types.find((t) => t.value === this.type())?.label);
  readonly status = signal('En ligne');
  readonly favorite = signal(false);
  readonly details = signal(false);
  reset() {
    this.type.set('web');
    this.status.set('En ligne');
    this.name.set('Altitude');
    this.description.set('Des itinéraires de randonnée à explorer dans les Alpes.');
  }
}
