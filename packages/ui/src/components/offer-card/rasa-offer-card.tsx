import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

/**
 * rasa-offer-card — Carte offre / tarif affichée dans un message bot.
 *
 * @prop eyebrow       - Libellé catégorie au-dessus du titre (ex: "Offre habitation")
 * @prop title         - Titre principal de l'offre
 * @prop priceAmount   - Montant du prix (ex: "24,90 €")
 * @prop pricePeriod   - Période tarifaire (ex: "/mois")
 * @prop text          - Texte descriptif de l'offre
 * @prop badge         - Étiquette de statut (ex: "Éligible immédiatement")
 * @prop ctaLabel      - Libellé du bouton d'action principal
 * @prop ctaUrl        - URL cible du bouton (vide = emit event uniquement)
 * @prop secondaryCtaLabel - Libellé du bouton secondaire optionnel
 * @prop secondaryCtaUrl   - URL cible du bouton secondaire
 */
@Component({
  tag: 'rasa-offer-card',
  styleUrl: 'rasa-offer-card.scss',
  shadow: true,
})
export class RasaOfferCard {
  /** Libellé catégorie affiché en haut de la carte (ex: "Offre habitation") */
  @Prop() eyebrow: string = '';

  /** Titre principal de la carte offre */
  @Prop() heading: string = '';

  /** Montant du prix (ex: "24,90 €") */
  @Prop() priceAmount: string = '';

  /** Période du prix (ex: "/mois") */
  @Prop() pricePeriod: string = '';

  /** Texte descriptif de l'offre */
  @Prop() text: string = '';

  /** Étiquette de statut (ex: "Éligible immédiatement") */
  @Prop() badge: string = '';

  /** Libellé du bouton d'action principal */
  @Prop() ctaLabel: string = '';

  /** URL cible du bouton principal (optionnel) */
  @Prop() ctaUrl: string = '';

  /** Libellé du bouton secondaire (optionnel) */
  @Prop() secondaryCtaLabel: string = '';

  /** URL cible du bouton secondaire (optionnel) */
  @Prop() secondaryCtaUrl: string = '';

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  render() {
    return (
      <div class="card">
        {this.eyebrow && <span class="card__eyebrow">{this.eyebrow}</span>}
        {this.heading && <h4 class="card__title">{this.heading}</h4>}
        {this.priceAmount && (
          <p class="price">
            <span class="price__amount">{this.priceAmount}</span>
            {this.pricePeriod && <span class="price__period">{this.pricePeriod}</span>}
          </p>
        )}
        {this.text && <p class="card__text">{this.text}</p>}
        {this.badge && (
          <p class="badge">
            <span class="badge__dot" aria-hidden="true"></span>
            {this.badge}
          </p>
        )}
        {(this.ctaLabel || this.secondaryCtaLabel) && (
          <div class="card__actions">
            {this.ctaLabel && (
              this.ctaUrl
                ? <a class="btn btn--solid btn--lg" href={this.ctaUrl}>{this.ctaLabel}</a>
                : <button type="button" class="btn btn--solid btn--lg">{this.ctaLabel}</button>
            )}
            {this.secondaryCtaLabel && (
              this.secondaryCtaUrl
                ? <a class="btn btn--outline" href={this.secondaryCtaUrl}>{this.secondaryCtaLabel}</a>
                : <button type="button" class="btn btn--outline">{this.secondaryCtaLabel}</button>
            )}
          </div>
        )}
      </div>
    );
  }
}
