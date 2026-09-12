import { createStore } from '@stencil/store';
import { CapBubbleRadius, CapDensity, CapTheme, MessageStyle, WIDGET_DEFAULT_CONFIGURATION } from '../rasa-chatbot-widget/constants';

export type WidgetConfig = {
  serverUrl: string;
  authenticationToken: string;
  autoOpen: boolean;
  botIcon: string;
  displayTimestamp: boolean;
  errorMessage: string;
  inputMessagePlaceholder: string;
  messageDelay: number;
  messageTimestamp: string;
  initialPayload: string;
  streamMessages: boolean;
  widgetTitle: string;
  enableFullscreen: boolean;
  enableSettings: boolean;
  senderId: string;
  widgetIcon: string;
  restEnabled: boolean;
  messageStyle: MessageStyle;
  capTheme: CapTheme;
  capBubbleRadius: CapBubbleRadius;
  capDensity: CapDensity;
  capBubbles: boolean;
};

const configStoreDefaults: WidgetConfig = {
  serverUrl: WIDGET_DEFAULT_CONFIGURATION.SERVER_URL,
  authenticationToken: WIDGET_DEFAULT_CONFIGURATION.AUTHENTICATION_TOKEN,
  autoOpen: WIDGET_DEFAULT_CONFIGURATION.AUTO_OPEN,
  botIcon: WIDGET_DEFAULT_CONFIGURATION.BOT_ICON,
  displayTimestamp: WIDGET_DEFAULT_CONFIGURATION.DISPLAY_TIMESTAMP,
  errorMessage: WIDGET_DEFAULT_CONFIGURATION.ERROR_MESSAGE,
  inputMessagePlaceholder: WIDGET_DEFAULT_CONFIGURATION.INPUT_MESSAGE_PLACEHOLDER,
  messageDelay: WIDGET_DEFAULT_CONFIGURATION.MESSAGE_DELAY,
  messageTimestamp: WIDGET_DEFAULT_CONFIGURATION.MESSAGE_TIMESTAMP,
  initialPayload: WIDGET_DEFAULT_CONFIGURATION.INITIAL_PAYLOAD,
  streamMessages: WIDGET_DEFAULT_CONFIGURATION.STREAM_MESSAGES,
  widgetTitle: WIDGET_DEFAULT_CONFIGURATION.WIDGET_TITLE,
  enableFullscreen: WIDGET_DEFAULT_CONFIGURATION.ENABLE_FULLSCREEN,
  enableSettings: WIDGET_DEFAULT_CONFIGURATION.ENABLE_SETTINGS,
  senderId: WIDGET_DEFAULT_CONFIGURATION.SENDER_ID,
  widgetIcon: WIDGET_DEFAULT_CONFIGURATION.WIDGET_ICON,
  restEnabled: WIDGET_DEFAULT_CONFIGURATION.REST_ENABLED,
  messageStyle: WIDGET_DEFAULT_CONFIGURATION.MESSAGE_STYLE,
  capTheme: WIDGET_DEFAULT_CONFIGURATION.CAP_THEME,
  capBubbleRadius: WIDGET_DEFAULT_CONFIGURATION.CAP_BUBBLE_RADIUS,
  capDensity: WIDGET_DEFAULT_CONFIGURATION.CAP_DENSITY,
  capBubbles: WIDGET_DEFAULT_CONFIGURATION.CAP_BUBBLES,
};

const { state } = createStore<WidgetConfig>({
  ...configStoreDefaults,
});

export const configStore = () => state;

export const setConfigStore = (config: Partial<WidgetConfig>) => {
  Object.entries(config).map(([key, value]) => {
    state[key] = value;
  });
};
