import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

/**
 * rasa-notice-card — Carte notification affichée dans un message bot.
 * Liseré orange à gauche (cap-card--notice), avec libellé, titre, texte et actions.
 *
 * @prop eyebrow         - Libellé catégorie (ex: "Notification")
 * @prop lead            - Titre de la notification (en gras)
 * @prop text            - Texte descriptif
 * @prop primaryLabel    - Libellé du bouton primaire
 * @prop primaryUrl      - URL du bouton primaire (optionnel)
 * @prop secondaryLabel  - Libellé du bouton secondaire (optionnel)
 * @prop secondaryUrl    - URL du bouton secondaire (optionnel)
 */
@Component({
  tag: 'rasa-notice-card',
  styleUrl: 'rasa-notice-card.scss',
  shadow: true,
})
export class RasaNoticeCard {
  /** Libellé catégorie (ex: "Notification") */
  @Prop() eyebrow: string = '';

  /** Titre / message principal de la notification */
  @Prop() lead: string = '';

  /** Texte descriptif secondaire */
  @Prop() text: string = '';

  /** Libellé du bouton d'action principal */
  @Prop() primaryLabel: string = '';

  /** URL du bouton principal (optionnel) */
  @Prop() primaryUrl: string = '';

  /** Libellé du bouton secondaire (optionnel) */
  @Prop() secondaryLabel: string = '';

  /** URL du bouton secondaire (optionnel) */
  @Prop() secondaryUrl: string = '';

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  render() {
    const hasActions = this.primaryLabel || this.secondaryLabel;
    return (
      <div class="card card--notice">
        {this.eyebrow && <span class="card__eyebrow">{this.eyebrow}</span>}
        {this.lead && <p class="card__lead">{this.lead}</p>}
        {this.text && <p class="card__text">{this.text}</p>}
        {hasActions && (
          <div class="card__actions">
            {this.primaryLabel && (
              this.primaryUrl
                ? <a class="btn btn--solid" href={this.primaryUrl}>{this.primaryLabel}</a>
                : <button type="button" class="btn btn--solid">{this.primaryLabel}</button>
            )}
            {this.secondaryLabel && (
              this.secondaryUrl
                ? <a class="btn btn--ghost" href={this.secondaryUrl}>{this.secondaryLabel}</a>
                : <button type="button" class="btn btn--ghost">{this.secondaryLabel}</button>
            )}
          </div>
        )}
      </div>
    );
  }
}
