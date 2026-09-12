import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

/**
 * rasa-confirm-modal — Modal de confirmation (action avant irréversible).
 *
 * @prop heading       - Titre de la modal
 * @prop text          - Texte explicatif
 * @prop variant       - default | danger (bordure rouge)
 * @prop confirmLabel  - Libellé du bouton de confirmation
 * @prop cancelLabel   - Libellé du bouton d'annulation
 * @prop fieldLabel    - Libellé du champ optionnel (ex: commentaire de dislike)
 * @prop fieldPlaceholder - Placeholder du champ optionnel
 *
 * @event confirmed - Émis avec { fieldValue? } si champ présent
 * @event cancelled - Émis au clic sur "Annuler"
 */
@Component({
  tag: 'rasa-confirm-modal',
  styleUrl: 'rasa-confirm-modal.scss',
  shadow: true,
})
export class RasaConfirmModal {
  @Prop() heading: string = '';
  @Prop() text: string = '';
  @Prop() variant: 'default' | 'danger' = 'default';
  @Prop() confirmLabel: string = 'Confirmer';
  @Prop() cancelLabel: string = 'Annuler';
  @Prop() fieldLabel: string = '';
  @Prop() fieldPlaceholder: string = '';

  @Event() confirmed: EventEmitter<{ fieldValue?: string }>;
  @Event() cancelled: EventEmitter<void>;

  private fieldRef: HTMLTextAreaElement;

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  render() {
    const isDanger = this.variant === 'danger';
    return (
      <div class={`modal ${isDanger ? 'modal--danger' : ''}`}>
        {this.heading && <h4 class="modal__title">{this.heading}</h4>}
        {this.text && <p class="modal__text">{this.text}</p>}
        {this.fieldLabel && (
          <p class="field">
            <label class="label" htmlFor="modal-field">{this.fieldLabel}</label>
            <textarea
              class="input"
              id="modal-field"
              rows={3}
              placeholder={this.fieldPlaceholder}
              ref={el => this.fieldRef = el as HTMLTextAreaElement}
            ></textarea>
          </p>
        )}
        <div class="modal__actions">
          <button type="button" class={`btn ${isDanger ? 'btn--danger' : 'btn--solid'}`}
                  onClick={() => this.confirmed.emit({ fieldValue: this.fieldRef?.value })}>
            {this.confirmLabel}
          </button>
          <button type="button" class="btn btn--ghost"
                  onClick={() => this.cancelled.emit()}>
            {this.cancelLabel}
          </button>
        </div>
      </div>
    );
  }
}
