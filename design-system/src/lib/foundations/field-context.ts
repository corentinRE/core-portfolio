import { InjectionToken, type Signal } from '@angular/core';

/** Contrat partagé pour associer aide et erreur sans importer le champ dans un atome. */
export interface FieldContext {
  readonly hint: Signal<string>;
  readonly hintId: string;
  readonly error: Signal<string>;
  readonly errorId: string;
}

export const FIELD_CONTEXT = new InjectionToken<FieldContext>('CoRe UI field');
