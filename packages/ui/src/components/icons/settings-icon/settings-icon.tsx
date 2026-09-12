import { Component, Prop, Host, h } from '@stencil/core';

import { calculateSize } from '../../../utils/calculate-size';

/** @internal **/
@Component({
  tag: 'rasa-icon-settings',
})
export class SettingsIcon {
  /** (optional) The width and height in pixels */
  @Prop({ reflect: true }) size?: number = 24;

  /** (optional) Sets the icon color via the `fill` attribute */
  @Prop() fill?: string = 'currentColor';

  /** (optional) Alias for `fill` */
  @Prop() color?: string = 'currentColor';

  /** (optional) If `true` the SVG element will get `aria-hidden="true"` */
  @Prop() decorative?: boolean = false;

  /** (optional) When using the icon standalone, make it meaningful for accessibility */
  @Prop() accessibilityTitle?: string;

  private getDimensions() {
    const viewBox = '0 0 26 26'.split(' ');
    const [_minW, _minH, width, height] = viewBox;
    return calculateSize(+width, +height, this.size);
  }

  render() {
    const ariaHidden = this.decorative ? { 'aria-hidden': 'true' } : {};
    const { width, height } = this.getDimensions();
    const fillColor = this.fill === 'currentColor' ? this.color : this.fill;

    return (
      <Host class="rasa-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 26 26" fill="none" {...ariaHidden}>
          {this.accessibilityTitle && <title>{this.accessibilityTitle}</title>}
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M6.5 3.75C6.91421 3.75 7.25 4.08579 7.25 4.5V13C7.25 13.4142 6.91421 13.75 6.5 13.75C6.08579 13.75 5.75 13.4142 5.75 13V4.5C5.75 4.08579 6.08579 3.75 6.5 3.75ZM13 3.75C13.4142 3.75 13.75 4.08579 13.75 4.5V8.75H15C15.4142 8.75 15.75 9.08579 15.75 9.5C15.75 9.91421 15.4142 10.25 15 10.25H11C10.5858 10.25 10.25 9.91421 10.25 9.5C10.25 9.08579 10.5858 8.75 11 8.75H12.25V4.5C12.25 4.08579 12.5858 3.75 13 3.75ZM19.5 3.75C19.9142 3.75 20.25 4.08579 20.25 4.5V13C20.25 13.4142 19.9142 13.75 19.5 13.75C19.0858 13.75 18.75 13.4142 18.75 13V4.5C18.75 4.08579 19.0858 3.75 19.5 3.75ZM13 12.25C13.4142 12.25 13.75 12.5858 13.75 13L13.75 21.5C13.75 21.9142 13.4142 22.25 13 22.25C12.5858 22.25 12.25 21.9142 12.25 21.5L12.25 13C12.25 12.5858 12.5858 12.25 13 12.25ZM3.75 16.5C3.75 16.0858 4.08579 15.75 4.5 15.75H8.5C8.91421 15.75 9.25 16.0858 9.25 16.5C9.25 16.9142 8.91421 17.25 8.5 17.25H7.25V21.5C7.25 21.9142 6.91421 22.25 6.5 22.25C6.08579 22.25 5.75 21.9142 5.75 21.5V17.25H4.5C4.08579 17.25 3.75 16.9142 3.75 16.5ZM16.75 16.5C16.75 16.0858 17.0858 15.75 17.5 15.75H21.5C21.9142 15.75 22.25 16.0858 22.25 16.5C22.25 16.9142 21.9142 17.25 21.5 17.25H20.25V21.5C20.25 21.9142 19.9142 22.25 19.5 22.25C19.0858 22.25 18.75 21.9142 18.75 21.5V17.25H17.5C17.0858 17.25 16.75 16.9142 16.75 16.5Z"
            fill={fillColor}
          />
        </svg>
      </Host>
    );
  }
}
