import { Component, Host, Prop, h } from '@stencil/core';

import { SENDER } from '@rasahq/chat-widget-sdk';
import { SenderType } from '@rasahq/chat-widget-sdk/dist/types/common.types';
import { configStore } from '../../store/config-store';
import { messageQueueService } from '../../store/message-queue';

@Component({
  tag: 'rasa-text-message-v2',
  styleUrl: 'rasa-text-message-v2.scss',
  shadow: true,
})
export class RasaTextMessageV2 {
  /**
   * Message value
   */
  @Prop() value: string;

  /**
   * Who sent the message
   */
  @Prop() sender: SenderType;

  /**
   * Is message from history
   */
  @Prop() isHistory = false;

  componentDidLoad() {
    if (this.sender !== SENDER.USER && configStore().streamMessages) return;
    messageQueueService.completeRendering();
  }

  render() {
    const isBot = this.sender === SENDER.BOT;
    const isUser = this.sender === SENDER.USER;

    return (
      <Host>
        <div class={{ 'msg': true, 'msg--bot': isBot, 'msg--user': isUser }}>
          {isBot && (
            <span class="msg__avatar msg__avatar--bot" aria-hidden="true">
              {configStore().botIcon
                ? <img src={configStore().botIcon} alt="" />
                : <span class="msg__avatar-initials">AI</span>
              }
            </span>
          )}
          <div class={{ 'msg__body': isBot, 'msg__bubble': true, 'msg__bubble--user': isUser, 'msg__bubble--bot': isBot }}>
            <rasa-text
              value={this.value}
              disableParsing={isUser}
              notifyCompleteRendering={configStore().streamMessages}
              enableStream={configStore().streamMessages && !this.isHistory}
            ></rasa-text>
          </div>
          {isUser && (
            <span class="msg__avatar msg__avatar--user" aria-hidden="true">
              <span class="msg__avatar-initials">ME</span>
            </span>
          )}
        </div>
      </Host>
    );
  }
}
