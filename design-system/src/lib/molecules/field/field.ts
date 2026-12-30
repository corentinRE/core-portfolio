import {
  APP_ID,
  ChangeDetectionStrategy,
  Component,
  InjectionToken,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import { FIELD_CONTEXT, type FieldContext } from '../../foundations/field-context';

// Une séquence par application, y compris pour chaque rendu côté serveur.
const nextFieldId = new InjectionToken<() => string>('core-ui field id', {
  providedIn: 'root',
  factory: () => {
    const prefix = inject(APP_ID);
    let count = 0;
    return () => `${prefix}-core-field-${++count}`;
  },
});

/** Enveloppe un seul contrôle natif. Le label l'associe sans imposer d'id. */
@Component({
  selector: 'core-ui-field',
  standalone: true,
  providers: [{ provide: FIELD_CONTEXT, useExisting: forwardRef(() => UiField) }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './field.html',
  styleUrl: './field.scss',
})
export class UiField implements FieldContext {
  readonly label = input.required<string>();
  readonly hint = input('');
  readonly error = input('');
  readonly hintId = inject(nextFieldId)();
  readonly errorId = `${this.hintId}-error`;
}
