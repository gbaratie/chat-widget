import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface Channel {
  /** Nom du canal (ex: "Téléphone", "Être rappelé") */
  name: string;
  /** Délai ou disponibilité (ex: "Sous 2 heures ouvrées") */
  delay?: string;
  /** Canal conseillé */
  advised?: boolean;
  /** Canal désactivé */
  disabled?: boolean;
  /** Type : callback | phone | agency | video | chat */
  type?: 'callback' | 'phone' | 'agency' | 'video' | 'chat';
}

/**
 * rasa-contact-card — Carte contact et canaux d'escalade.
 *
 * @prop name     - Nom de l'interlocuteur
 * @prop role     - Rôle/agence (ex: "Gestionnaire sinistres · agence de Lyon")
 * @prop initials - Initiales de l'avatar (ex: "TB")
 * @prop channels - Tableau JSON des canaux [{ name, delay?, advised?, disabled?, type? }]
 *
 * @event channelClicked - Émis au clic sur un canal avec { index, channel }
 */
@Component({
  tag: 'rasa-contact-card',
  styleUrl: 'rasa-contact-card.scss',
  shadow: true,
})
export class RasaContactCard {
  @Prop() name: string = '';
  @Prop() role: string = '';
  @Prop() initials: string = '';
  @Prop() channels: Channel[] | string = [];

  @Event() channelClicked: EventEmitter<{ index: number; channel: Channel }>;

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getChannels(): Channel[] {
    if (typeof this.channels === 'string') {
      try { return JSON.parse(this.channels); } catch { return []; }
    }
    return this.channels || [];
  }

  private renderChannelIcon(type: string = 'phone') {
    const icons: Record<string, any> = {
      callback: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>,
      phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/></svg>,
      agency: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
      video: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="12" height="11" rx="2"/><path d="M15 11l6-3v8l-6-3z"/></svg>,
      chat: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    };
    return icons[type] || icons.phone;
  }

  render() {
    const channels = this.getChannels();
    return (
      <div class="contact">
        <div class="contact__header">
          <span class="avatar" aria-hidden="true">{this.initials}</span>
          <span class="contact__identity">
            {this.name && <span class="contact__name">{this.name}</span>}
            {this.role && <span class="contact__role">{this.role}</span>}
          </span>
        </div>
        {channels.length > 0 && (
          <div class="channels">
            {channels.map((channel, i) => (
              <button
                type="button"
                class={`channel ${channel.advised ? 'channel--advised' : ''}`}
                disabled={channel.disabled}
                onClick={() => !channel.disabled && this.channelClicked.emit({ index: i, channel })}
              >
                <span class="channel__icon" aria-hidden="true">
                  {this.renderChannelIcon(channel.type)}
                </span>
                <span class="channel__body">
                  <span class="channel__name">{channel.name}</span>
                  {channel.delay && <span class="channel__delay">{channel.delay}</span>}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
}
