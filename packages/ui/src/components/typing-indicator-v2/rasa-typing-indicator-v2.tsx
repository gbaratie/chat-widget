import { Component, Host, Prop, h } from '@stencil/core';

@Component({
  tag: 'rasa-typing-indicator-v2',
  styleUrl: 'rasa-typing-indicator-v2.scss',
  shadow: true,
})
export class TypingIndicatorV2 {
  /**
   * Text label displayed next to the animated dots.
   * Defaults to "Rédaction en cours…"
   */
  @Prop() label: string = 'Rédaction en cours\u2026';

  render() {
    return (
      <Host>
        <p class="typing" role="status">
          <span class="typing__dot" aria-hidden="true"></span>
          <span class="typing__dot" aria-hidden="true"></span>
          <span class="typing__dot" aria-hidden="true"></span>
          <span class="typing__label">{this.label}</span>
        </p>
      </Host>
    );
  }
}
