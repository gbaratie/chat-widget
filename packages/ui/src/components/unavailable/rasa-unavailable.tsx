import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export type UnavailableType = 'outage' | 'maintenance' | 'quota';

/**
 * rasa-unavailable — Message d'indisponibilité du service.
 *
 * @prop type      - Type : outage | maintenance | quota
 * @prop heading   - Titre du message
 * @prop text      - Texte explicatif
 * @prop when      - Quand reprendre (ex: "Réessayez dans quelques minutes")
 * @prop ctaLabel  - Libellé du bouton d'action (ex: "Réessayer")
 *
 * @event actionClicked - Émis au clic sur le bouton
 */
@Component({
  tag: 'rasa-unavailable',
  styleUrl: 'rasa-unavailable.scss',
  shadow: true,
})
export class RasaUnavailable {
  @Prop() type: UnavailableType = 'outage';
  @Prop() heading: string = '';
  @Prop() text: string = '';
  @Prop() when: string = '';
  @Prop() ctaLabel: string = '';

  @Event() actionClicked: EventEmitter<void>;

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private renderIcon(type: UnavailableType) {
    if (type === 'outage') {
      return (
        <svg class="icon" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path d="M13 2C7.477 2 3 6.477 3 12s4.477 10 10 10 10-4.477 10-10S18.523 2 13 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm-1-5h2v2h-2zm0-8h2v6h-2z" fill="currentColor"/>
        </svg>
      );
    }
    if (type === 'maintenance') {
      return (
        <svg class="icon" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path d="M21 7l-4-4-9 9 4 4 9-9zm-14.5 11.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM18 2l-2 2 4 4 2-2-4-4z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      );
    }
    // quota
    return (
      <svg class="icon" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <circle cx="13" cy="13" r="10" stroke="currentColor" stroke-width="1.5"/>
        <path d="M13 8v5l3 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    );
  }

  render() {
    return (
      <div class={`unavailable unavailable--${this.type}`}
           role={this.type === 'outage' ? 'alert' : undefined}>
        {this.renderIcon(this.type)}
        {this.heading && <p class="unavailable__heading">{this.heading}</p>}
        {this.text && <p class="unavailable__text">{this.text}</p>}
        {this.when && <p class="unavailable__when">{this.when}</p>}
        {this.ctaLabel && (
          <div class="unavailable__actions">
            <button type="button" class="btn btn--outline"
                    onClick={() => this.actionClicked.emit()}>
              {this.ctaLabel}
            </button>
          </div>
        )}
      </div>
    );
  }
}
