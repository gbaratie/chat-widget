import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface CoverageRow {
  /** Intitulé de la garantie */
  name: string;
  /** Plafond d'indemnisation */
  ceiling: string;
  /** Franchise */
  deductible: string;
}

/**
 * rasa-coverage-table — Tableau de garanties affiché dans un message bot.
 *
 * @prop title  - Titre du tableau (ex: "Tableau de garanties")
 * @prop rows   - Tableau JSON des garanties [{ name, ceiling, deductible }]
 */
@Component({
  tag: 'rasa-coverage-table',
  styleUrl: 'rasa-coverage-table.scss',
  shadow: true,
})
export class RasaCoverageTable {
  /** Titre du tableau */
  @Prop() heading: string = '';

  /** Lignes de garanties (JSON array) */
  @Prop() rows: CoverageRow[] | string = [];

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getRows(): CoverageRow[] {
    if (typeof this.rows === 'string') {
      try { return JSON.parse(this.rows); } catch { return []; }
    }
    return this.rows || [];
  }

  render() {
    const rows = this.getRows();
    return (
      <div class="card">
        {this.heading && <h4 class="card__title">{this.heading}</h4>}
        <dl class="coverage">
          <div class="coverage__header" aria-hidden="true">
            <span>Garantie</span>
            <span>Plafond</span>
            <span>Franchise</span>
          </div>
          {rows.map(row => (
            <div class="coverage__row">
              <dt class="coverage__name">{row.name}</dt>
              <dd class="coverage__meta">
                <span class="coverage__pair">
                  <span class="coverage__key">Plafond</span>
                  {row.ceiling}
                </span>
                <span class="coverage__pair">
                  <span class="coverage__key">Franchise</span>
                  {row.deductible}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
}
