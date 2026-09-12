import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';
import { StepItem } from '../steps/rasa-steps';

export type ClaimStatus = 'progress' | 'success' | 'info' | 'warning' | 'error' | 'neutral';

/**
 * rasa-claim-card — Carte de suivi de sinistre avec badge de statut.
 * Intègre un rasa-steps optionnel pour le suivi détaillé.
 *
 * @prop ref          - Référence du dossier (ex: "Sinistre n° S-2026-000312")
 * @prop claimTitle   - Titre du sinistre (ex: "Dégât des eaux — salle de bains")
 * @prop status       - Statut : progress | success | info | warning | error | neutral
 * @prop statusLabel  - Libellé du badge de statut (ex: "En cours")
 * @prop meta         - Métadonnées (JSON array de strings, ex: ["Ouvert le 28 août 2026", "Contrat H-2026-004821"])
 * @prop steps        - Étapes du suivi (JSON array StepItem[], voir rasa-steps)
 * @prop ctaLabel     - Libellé du bouton d'action (ex: "Suivre le dossier")
 * @prop ctaUrl       - URL du bouton (optionnel)
 */
@Component({
  tag: 'rasa-claim-card',
  styleUrl: 'rasa-claim-card.scss',
  shadow: true,
})
export class RasaClaimCard {
  /** Référence du dossier (ex: "Sinistre n° S-2026-000312") */
  @Prop() claimRef: string = '';

  /** Titre du sinistre */
  @Prop() claimTitle: string = '';

  /** Statut du badge */
  @Prop() status: ClaimStatus = 'progress';

  /** Libellé textuel du badge de statut */
  @Prop() statusLabel: string = '';

  /** Métadonnées (JSON array de strings) */
  @Prop() meta: string[] | string = [];

  /** Étapes de suivi (JSON array StepItem[]) */
  @Prop() steps: StepItem[] | string = [];

  /** Libellé du bouton d'action */
  @Prop() ctaLabel: string = '';

  /** URL du bouton d'action */
  @Prop() ctaUrl: string = '';

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getMeta(): string[] {
    if (typeof this.meta === 'string') {
      try { return JSON.parse(this.meta); } catch { return []; }
    }
    return this.meta || [];
  }

  private getSteps(): StepItem[] {
    if (typeof this.steps === 'string') {
      try { return JSON.parse(this.steps); } catch { return []; }
    }
    return this.steps || [];
  }

  private renderStatusIcon(status: ClaimStatus) {
    const icons = {
      progress: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="7"/></svg>,
      success: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>,
      info: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>,
      warning: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>,
      error: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>,
      neutral: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>,
    };
    return icons[status] || icons.progress;
  }

  render() {
    const meta = this.getMeta();
    const steps = this.getSteps();
    const hasSteps = steps.length > 0;

    return (
      <div class="claim">
        <div class="claim__header">
          {this.claimRef && <span class="claim__ref">{this.claimRef}</span>}
          <span class={`badge badge--${this.status}`}>
            {this.renderStatusIcon(this.status)}
            {this.statusLabel}
          </span>
        </div>
        {this.claimTitle && <p class="claim__title">{this.claimTitle}</p>}
        {meta.length > 0 && (
          <p class="claim__meta">
            {meta.map(m => <span>{m}</span>)}
          </p>
        )}
        {hasSteps && (
          <div class="claim__track">
            <rasa-steps steps={steps as StepItem[]}></rasa-steps>
          </div>
        )}
        {this.ctaLabel && (
          <div class="claim__actions">
            {this.ctaUrl
              ? <a class="btn btn--solid" href={this.ctaUrl}>{this.ctaLabel}</a>
              : <button type="button" class="btn btn--solid">{this.ctaLabel}</button>
            }
          </div>
        )}
      </div>
    );
  }
}
