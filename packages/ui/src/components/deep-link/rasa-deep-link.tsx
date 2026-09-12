import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface DeepLinkItem {
  label: string;
  target?: string;
  intent: string;
  disabled?: boolean;
  iconType?: 'contact' | 'invoice' | 'contract' | 'claim';
}

/**
 * rasa-deep-link — Lien profond vers un outil interne.
 * Émet une intention (data-cap-intent) — jamais une URL réelle.
 *
 * @prop links - Tableau JSON de liens profonds [{ label, target?, intent, disabled?, iconType? }]
 *
 * @event deepLinkClicked - { intent, item } — émis au clic
 */
@Component({
  tag: 'rasa-deep-link',
  styleUrl: 'rasa-deep-link.scss',
  shadow: true,
})
export class RasaDeepLink {
  @Prop() links: DeepLinkItem[] | string = [];

  @Event() deepLinkClicked: EventEmitter<{ intent: string; item: DeepLinkItem }>;

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getLinks(): DeepLinkItem[] {
    if (typeof this.links === 'string') {
      try { return JSON.parse(this.links); } catch { return []; }
    }
    return this.links || [];
  }

  private renderContactIcon() {
    return <svg viewBox="0 0 26 26" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M13 4.25C11.3431 4.25 10 5.59315 10 7.25C10 8.90685 11.3431 10.25 13 10.25C14.6569 10.25 16 8.90685 16 7.25C16 5.59315 14.6569 4.25 13 4.25ZM8.5 7.25C8.5 4.76472 10.5147 2.75 13 2.75C15.4853 2.75 17.5 4.76472 17.5 7.25C17.5 9.73528 15.4853 11.75 13 11.75C10.5147 11.75 8.5 9.73528 8.5 7.25ZM4.75 19C4.75 15.8244 7.32436 13.25 10.5 13.25H15.5C18.6756 13.25 21.25 15.8244 21.25 19V19.5C21.25 21.5711 19.5711 23.25 17.5 23.25H8.5C6.42893 23.25 4.75 21.5711 4.75 19.5V19ZM10.5 14.75C8.15279 14.75 6.25 16.6528 6.25 19V19.5C6.25 20.7426 7.25736 21.75 8.5 21.75H17.5C18.7426 21.75 19.75 20.7426 19.75 19.5V19C19.75 16.6528 17.8472 14.75 15.5 14.75H10.5Z" fill="currentColor"/></svg>;
  }

  private renderArrowIcon() {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 16L16 8M9.5 8H16v6.5"/></svg>;
  }

  render() {
    const links = this.getLinks();
    return (
      <div class="deeplinks">
        {links.map(link => (
          <button
            type="button"
            class="deeplink"
            data-cap-intent={link.intent}
            disabled={link.disabled}
            onClick={() => !link.disabled && this.deepLinkClicked.emit({ intent: link.intent, item: link })}
          >
            <span class="deeplink__icon" aria-hidden="true">
              {this.renderContactIcon()}
            </span>
            <span class="deeplink__body">
              <span class="deeplink__label">{link.label}</span>
              {link.target && <span class="deeplink__target">{link.target}</span>}
            </span>
            {!link.disabled && <span class="deeplink__arrow" aria-hidden="true">{this.renderArrowIcon()}</span>}
          </button>
        ))}
      </div>
    );
  }
}
