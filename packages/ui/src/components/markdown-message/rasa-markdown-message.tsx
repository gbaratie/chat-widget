import { Component, Host, Prop, Watch, h } from '@stencil/core';
import { mdToHtml } from '../../utils/markdown-to-html';

@Component({
  tag: 'rasa-markdown-message',
  styleUrl: 'rasa-markdown-message.scss',
  shadow: true,
})
export class RasaMarkdownMessage {
  /**
   * Raw Markdown string sent by the bot.
   * Converted to HTML automatically by mdToHtml() before rendering.
   * Pre-rendered HTML blocks (lines starting with a tag) are passed through as-is.
   */
  @Prop() html: string;

  /**
   * When true, removes the card border and background (inline/bare variant).
   */
  @Prop() bare = false;

  private container: HTMLDivElement;

  componentDidLoad() {
    this.injectHtml();
  }

  @Watch('html')
  onHtmlChange() {
    this.injectHtml();
  }

  private injectHtml() {
    if (this.container) {
      this.container.innerHTML = mdToHtml(this.html || '');
    }
  }

  render() {
    return (
      <Host>
        <div
          class={{ 'markdown': true, 'markdown--bare': this.bare }}
          ref={el => (this.container = el as HTMLDivElement)}
        ></div>
      </Host>
    );
  }
}
