import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface CompareOffer {
  name: string;
  price: string;
  advised?: boolean;
}

export interface CompareCriterion {
  label: string;
  /** Valeurs pour chaque offre — true = oui, false = non, string = valeur texte */
  values: (boolean | string)[];
}

/**
 * rasa-compare-table — Tableau comparatif d'offres.
 *
 * @prop offers    - JSON array des offres [{ name, price, advised? }]
 * @prop criteria  - JSON array des critères [{ label, values[] }]
 */
@Component({
  tag: 'rasa-compare-table',
  styleUrl: 'rasa-compare-table.scss',
  shadow: true,
})
export class RasaCompareTable {
  @Prop() offers: CompareOffer[] | string = [];
  @Prop() criteria: CompareCriterion[] | string = [];

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private parse<T>(prop: T[] | string): T[] {
    if (typeof prop === 'string') {
      try { return JSON.parse(prop); } catch { return []; }
    }
    return (prop as T[]) || [];
  }

  private renderCheckIcon() {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.53 7.97a.75.75 0 0 0-1.06-1.06l-4.97 4.97-1.97-1.97a.75.75 0 0 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l5.5-5.5z" fill="currentColor"/></svg>;
  }

  private renderXIcon() {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.78 5.22a.75.75 0 0 1 0 1.06L13.06 12l2.72 2.72a.75.75 0 1 1-1.06 1.06L12 13.06l-2.72 2.72a.75.75 0 0 1-1.06-1.06L10.94 12 8.22 9.28a.75.75 0 0 1 1.06-1.06L12 10.94l2.72-2.72a.75.75 0 0 1 1.06 0z" fill="currentColor"/></svg>;
  }

  private renderCellValue(val: boolean | string) {
    if (val === true) return <span class="cell cell--yes">{this.renderCheckIcon()}Oui</span>;
    if (val === false) return <span class="cell cell--no">{this.renderXIcon()}Non</span>;
    return <span class="cell cell--text">{val}</span>;
  }

  render() {
    const offers = this.parse<CompareOffer>(this.offers);
    const criteria = this.parse<CompareCriterion>(this.criteria);

    return (
      <div class="compare">
        <table class="compare__table">
          <thead>
            <tr>
              <td class="compare__crit"></td>
              {offers.map(offer => (
                <th class={`compare__offer ${offer.advised ? 'compare__offer--advised' : ''}`} scope="col">
                  {offer.name}
                  {offer.advised && <span class="compare__advice">Conseillée</span>}
                  <span class="compare__price">{offer.price}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map(crit => (
              <tr>
                <th class="compare__crit" scope="row">{crit.label}</th>
                {crit.values.map(val => <td>{this.renderCellValue(val)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
