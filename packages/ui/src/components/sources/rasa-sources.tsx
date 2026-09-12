import { Component, Prop, h, State } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface Source {
  /** Titre du document source */
  label: string;
  /** Domaine du document */
  domain?: string;
  /** URL du document */
  href: string;
}

/**
 * rasa-sources — Sources de la réponse, repliables via <details>.
 * Affiche un badge avec le nombre de sources et déploie la liste au clic.
 *
 * @prop sources  - Tableau JSON des sources [{ label, domain?, href }]
 * @prop compact  - true = variante compacte (icône 28×28 px, sans libellé count)
 */
@Component({
  tag: 'rasa-sources',
  styleUrl: 'rasa-sources.scss',
  shadow: true,
})
export class RasaSources {
  /** Sources (JSON array ou objet JS) */
  @Prop() sources: Source[] | string = [];

  /** Variante compacte (pour la barre d'actions) */
  @Prop() compact: boolean = false;

  @State() open: boolean = false;

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getSources(): Source[] {
    if (typeof this.sources === 'string') {
      try { return JSON.parse(this.sources); } catch { return []; }
    }
    return this.sources || [];
  }

  private renderFolderIcon() {
    return (
      <svg class="icon-folder" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.2583 6.65H19.538C19.508 5.9 19.3279 5.36 18.9977 4.97C18.5875 4.48 17.9873 4.25 17.1169 4.25H10.5139C9.96362 3.46 9.07322 3 8.12278 3H4.51114C3.13051 3 2 4.15 2 5.57V10.03C2 10.03 2 10.1 2 10.13C2 10.15 2 10.23 2 10.3V20.03C2 22.38 3.3306 23.68 5.7417 23.68H20.7185V23.66C22.7194 23.54 23.92 22.25 24 20.11C24 20.07 24 20.03 24 19.98V10.3C24 7.95 22.6694 6.65 20.2483 6.65H20.2583ZM5.7417 6.65C4.82128 6.65 4.05093 6.84 3.46066 7.2V5.57C3.46066 4.97 3.93088 4.49 4.52115 4.49H8.13279C8.62301 4.49 9.07322 4.73 9.35334 5.14C9.60346 5.52 10.0236 5.74 10.4739 5.74H17.1369C17.5371 5.74 17.7972 5.81 17.9072 5.94C17.9773 6.03 18.0673 6.22 18.0973 6.65H5.7417ZM3.46066 10.3C3.46066 8.74 4.12096 8.1 5.7417 8.1H20.2583C21.889 8.1 22.5493 8.74 22.5493 10.3V19.97C22.5193 21.55 21.899 22.2 20.4084 22.2L5.7417 22.23C4.12096 22.23 3.46066 21.59 3.46066 20.03V10.3Z" fill="currentColor"/>
      </svg>
    );
  }

  private renderChevronIcon() {
    return (
      <svg class={`icon-chevron ${this.open ? 'icon-chevron--open' : ''}`} aria-hidden="true"
           viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="m6 9 6 6 6-6"/>
      </svg>
    );
  }

  private renderExternalIcon() {
    return (
      <svg class="icon-external" aria-hidden="true" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 17 17 7"/>
        <path d="M8 7h9v9"/>
      </svg>
    );
  }

  render() {
    const sources = this.getSources();
    const count = sources.length;
    if (count === 0) return null;

    return (
      <details class={`sources ${this.compact ? 'sources--compact' : ''}`}
               onToggle={(e: Event) => this.open = (e.target as HTMLDetailsElement).open}>
        <summary class="sources__summary">
          {this.renderFolderIcon()}
          {!this.compact && <span class="sources__count">{count} source{count > 1 ? 's' : ''}</span>}
          {this.compact && <span class="sources__badge-overlay" aria-hidden="true">{count}</span>}
          {!this.compact && this.renderChevronIcon()}
        </summary>
        <div class="sources__panel">
          {sources.map((source, i) => (
            <a href={source.href} target="_blank" rel="noopener" class="sources__row">
              <span class="sources__badge" aria-hidden="true">{i + 1}</span>
              <span class="sources__body">
                <span class="sources__title">{source.label}</span>
                {source.domain && <span class="sources__domain">{source.domain}</span>}
              </span>
              {!this.compact && this.renderExternalIcon()}
            </a>
          ))}
        </div>
      </details>
    );
  }
}
