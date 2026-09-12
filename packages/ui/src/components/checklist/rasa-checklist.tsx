import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface ChecklistItem {
  /** Intitulé de la pièce */
  label: string;
  /** Note explicative */
  note?: string;
  /** Statut : done | todo | rejected */
  status: 'done' | 'todo' | 'rejected';
  /** Libellé du bouton d'action (ex: "Ajouter", "Remplacer") */
  actionLabel?: string;
}

/**
 * rasa-checklist — Checklist de pièces d'un dossier affichée dans un message bot.
 *
 * @prop items   - Tableau JSON des pièces [{ label, note, status, actionLabel? }]
 * @prop summary - Texte résumé affiché sous la liste (ex: "2 sur 3 · plus qu'un document")
 */
@Component({
  tag: 'rasa-checklist',
  styleUrl: 'rasa-checklist.scss',
  shadow: true,
})
export class RasaChecklist {
  /** Items de la checklist (JSON array ou objet JS) */
  @Prop() items: ChecklistItem[] | string = [];

  /** Texte résumé affiché sous la liste */
  @Prop() summary: string = '';

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getItems(): ChecklistItem[] {
    if (typeof this.items === 'string') {
      try { return JSON.parse(this.items); } catch { return []; }
    }
    return this.items || [];
  }

  private renderIcon(status: string) {
    if (status === 'done') {
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7"/>
        </svg>
      );
    }
    if (status === 'rejected') {
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
             stroke-linecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/>
          <path d="M12 7v6M12 16.5v.5"/>
        </svg>
      );
    }
    // todo
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
           stroke-linecap="round" aria-hidden="true">
        <path d="M6 12h12"/>
      </svg>
    );
  }

  render() {
    const items = this.getItems();
    const doneCount = items.filter(i => i.status === 'done').length;
    const total = items.length;

    return (
      <div class="wrapper">
        <ul class="checklist">
          {items.map(item => (
            <li class={`checklist__item checklist__item--${item.status}`}>
              <span class="checklist__icon" aria-hidden="true">
                {this.renderIcon(item.status)}
              </span>
              <span class="checklist__body">
                <span class="checklist__label">{item.label}</span>
                {item.note && <span class="checklist__note">{item.note}</span>}
              </span>
              {item.actionLabel && (
                <button type="button" class="btn btn--outline">{item.actionLabel}</button>
              )}
            </li>
          ))}
        </ul>
        {(this.summary || total > 0) && (
          <p class="summary">
            <span>{this.summary || `${doneCount} sur ${total}`}</span>
            <progress class="progress" max={total} value={doneCount}
                      aria-label={`${doneCount} pièces reçues sur ${total}`}></progress>
          </p>
        )}
      </div>
    );
  }
}
