import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface LinkItem {
  /** Libellé du lien */
  label: string;
  /** Domaine affiché sous le libellé */
  domain?: string;
  /** URL cible */
  href: string;
}

/**
 * rasa-link-list — Liste de liens externes ou internes citée par le bot.
 *
 * @prop heading - Titre de la liste (ex: "Pages utiles")
 * @prop links   - Tableau JSON des liens [{ label, domain?, href }]
 */
@Component({
  tag: 'rasa-link-list',
  styleUrl: 'rasa-link-list.scss',
  shadow: true,
})
export class RasaLinkList {
  /** Titre de la liste */
  @Prop() heading: string = '';

  /** Liens (JSON array ou objet JS) */
  @Prop() links: LinkItem[] | string = [];

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getLinks(): LinkItem[] {
    if (typeof this.links === 'string') {
      try { return JSON.parse(this.links); } catch { return []; }
    }
    return this.links || [];
  }

  private renderDocIcon() {
    return (
      <svg class="item__icon" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M19 3.5H7C6.17157 3.5 5.5 4.17157 5.5 5V21C5.5 21.8284 6.17157 22.5 7 22.5H19C19.8284 22.5 20.5 21.8284 20.5 21V5C20.5 4.17157 19.8284 3.5 19 3.5ZM7 2C5.34315 2 4 3.34315 4 5V21C4 22.6569 5.34315 24 7 24H19C20.6569 24 22 22.6569 22 21V5C22 3.34315 20.6569 2 19 2H7Z" fill="currentColor"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M8 8.5C8 8.08579 8.33579 7.75 8.75 7.75H17.25C17.6642 7.75 18 8.08579 18 8.5C18 8.91421 17.6642 9.25 17.25 9.25H8.75C8.33579 9.25 8 8.91421 8 8.5ZM8 13C8 12.5858 8.33579 12.25 8.75 12.25H17.25C17.6642 12.25 18 12.5858 18 13C18 13.4142 17.6642 13.75 17.25 13.75H8.75C8.33579 13.75 8 13.4142 8 13ZM8 17.5C8 17.0858 8.33579 16.75 8.75 16.75H14C14.4142 16.75 14.75 17.0858 14.75 17.5C14.75 17.9142 14.4142 18.25 14 18.25H8.75C8.33579 18.25 8 17.9142 8 17.5Z" fill="currentColor"/>
      </svg>
    );
  }

  private renderArrowIcon() {
    return (
      <svg class="item__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 17 17 7"/>
        <path d="M8 7h9v9"/>
      </svg>
    );
  }

  render() {
    const links = this.getLinks();
    return (
      <div class="linklist">
        {this.heading && <span class="linklist__heading">{this.heading}</span>}
        {links.map(link => (
          <a class="item" href={link.href} target="_blank" rel="noopener">
            {this.renderDocIcon()}
            <span class="item__body">
              <span class="item__label">{link.label}</span>
              {link.domain && <span class="item__domain">{link.domain}</span>}
            </span>
            {this.renderArrowIcon()}
          </a>
        ))}
      </div>
    );
  }
}
