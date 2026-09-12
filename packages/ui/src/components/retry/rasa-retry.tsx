import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export type RetryState = 'idle' | 'retrying' | 'exhausted';

/**
 * rasa-retry — Composant d'erreur avec relance affiché dans un message bot.
 * Indique ce qui a échoué et propose l'action de relance.
 *
 * @prop state       - État : idle (relance possible) | retrying | exhausted (épuisé)
 * @prop message     - Message principal (ex: "La réponse n'a pas abouti.")
 * @prop hint        - Texte d'aide (ex: "Votre question a bien été reçue...")
 * @prop attempts    - Numéro de la tentative en cours (ex: 1)
 * @prop maxAttempts - Nombre maximum de tentatives (ex: 3)
 * @prop errorDetail - Détail technique pour le support (replié dans <details>)
 * @prop retryLabel  - Libellé du bouton de relance (défaut: "Réessayer")
 * @prop escalateLabel - Libellé du bouton d'escalade (ex: "Contacter un conseiller")
 *
 * @event retryClicked    - Émis au clic sur "Réessayer"
 * @event escalateClicked - Émis au clic sur le bouton d'escalade
 */
@Component({
  tag: 'rasa-retry',
  styleUrl: 'rasa-retry.scss',
  shadow: true,
})
export class RasaRetry {
  @Prop() state: RetryState = 'idle';
  @Prop() message: string = '';
  @Prop() hint: string = '';
  @Prop() attempts: number = 1;
  @Prop() maxAttempts: number = 3;
  @Prop() errorDetail: string = '';
  @Prop() retryLabel: string = 'Réessayer';
  @Prop() escalateLabel: string = 'Contacter un conseiller';

  @Event() retryClicked: EventEmitter<void>;
  @Event() escalateClicked: EventEmitter<void>;

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  render() {
    const isExhausted = this.state === 'exhausted';
    const isRetrying = this.state === 'retrying';

    return (
      <div class={`retry retry--${this.state}`} role={this.state !== 'retrying' ? 'alert' : undefined}>
        <p class="retry__message">{this.message}</p>
        {this.hint && <p class="retry__hint">{this.hint}</p>}
        <div class="retry__actions">
          {!isExhausted && (
            <button type="button" class="btn btn--solid" disabled={isRetrying}
                    onClick={() => this.retryClicked.emit()}>
              {this.retryLabel}
            </button>
          )}
          {isExhausted && (
            <button type="button" class="btn btn--outline"
                    onClick={() => this.escalateClicked.emit()}>
              {this.escalateLabel}
            </button>
          )}
          <span class="retry__attempts">
            Tentative {this.attempts} sur {this.maxAttempts}
          </span>
        </div>
        {isExhausted && this.errorDetail && (
          <details class="retry__detail">
            <summary>Détail technique</summary>
            <pre>{this.errorDetail}</pre>
          </details>
        )}
      </div>
    );
  }
}
