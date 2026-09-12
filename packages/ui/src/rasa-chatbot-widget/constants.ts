export const DISCONNECT_TIMEOUT = 5_000;
export const MARKDOWN_MESSAGE_TYPE = 'markdown' as const;
export const DEBOUNCE_THRESHOLD = 1_000;

export const MESSAGE_STYLE_V1 = 'v1' as const;
export const MESSAGE_STYLE_V2 = 'v2' as const;
export type MessageStyle = typeof MESSAGE_STYLE_V1 | typeof MESSAGE_STYLE_V2;

export const WIDGET_DEFAULT_CONFIGURATION = {
  AUTHENTICATION_TOKEN: '',
  AUTO_OPEN: false,
  BOT_ICON: '',
  DISPLAY_TIMESTAMP: false,
  ERROR_MESSAGE: 'Something bad happened',
  INPUT_MESSAGE_PLACEHOLDER: 'Type your message here',
  MESSAGE_DELAY: 600,
  MESSAGE_TIMESTAMP: '',
  STREAM_MESSAGES: false,
  WIDGET_TITLE: 'Rasa Widget',
  TOGGLE_FULLSCREEN: false,
  SENDER_ID: '',
  WIDGET_ICON: '',
  INITIAL_PAYLOAD: '',
  SERVER_URL: '',
  REST_ENABLED: false,
  MESSAGE_STYLE: MESSAGE_STYLE_V2,
};
