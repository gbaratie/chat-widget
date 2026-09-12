import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface FormField {
  /** Nom du champ (attribut name) */
  name: string;
  /** Libellé visible */
  label: string;
  /** Type HTML (text, email, date, tel…) */
  type?: string;
  /** Placeholder */
  placeholder?: string;
  /** Texte d'aide (hint) */
  hint?: string;
  /** Champ obligatoire */
  required?: boolean;
  /** inputmode HTML */
  inputmode?: string;
}

/**
 * rasa-inline-form — Formulaire inline affiché dans un message bot.
 *
 * @prop heading     - Titre du formulaire
 * @prop fields      - Champs du formulaire (JSON array FormField[])
 * @prop submitLabel - Libellé du bouton de soumission
 * @prop action      - URL de soumission du formulaire (optionnel)
 *
 * @event formSubmit - Émis à la soumission avec un objet FormData-like { fieldName: value }
 */
@Component({
  tag: 'rasa-inline-form',
  styleUrl: 'rasa-inline-form.scss',
  shadow: true,
})
export class RasaInlineForm {
  /** Titre du formulaire */
  @Prop() heading: string = '';

  /** Champs du formulaire (JSON array ou objet JS) */
  @Prop() fields: FormField[] | string = [];

  /** Libellé du bouton de soumission */
  @Prop() submitLabel: string = 'Envoyer';

  /** URL de soumission (optionnel) */
  @Prop() action: string = '';

  /** Émis à la soumission avec les valeurs saisies */
  @Event() formSubmit: EventEmitter<Record<string, string>>;

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getFields(): FormField[] {
    if (typeof this.fields === 'string') {
      try { return JSON.parse(this.fields); } catch { return []; }
    }
    return this.fields || [];
  }

  private handleSubmit = (e: Event) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data: Record<string, string> = {};
    new FormData(form).forEach((val, key) => { data[key] = val as string; });
    this.formSubmit.emit(data);
  };

  render() {
    const fields = this.getFields();
    return (
      <form class="card" onSubmit={this.handleSubmit} action={this.action || undefined} method={this.action ? 'post' : undefined}>
        {this.heading && <h4 class="card__title">{this.heading}</h4>}
        {fields.map((field, i) => {
          const id = `rif-${field.name}-${i}`;
          const hintId = field.hint ? `${id}-hint` : undefined;
          return (
            <p class="field">
              <label class="label" htmlFor={id}>{field.label}</label>
              <input
                class="input"
                id={id}
                name={field.name}
                type={field.type || 'text'}
                placeholder={field.placeholder}
                inputMode={field.inputmode as any}
                aria-describedby={hintId}
                required={field.required}
                autocomplete="off"
              />
              {field.hint && <span class="hint" id={hintId}>{field.hint}</span>}
            </p>
          );
        })}
        <button type="submit" class="btn btn--solid btn--lg">{this.submitLabel}</button>
      </form>
    );
  }
}
