export const DISCONNECT_TIMEOUT = 5_000;
export const MARKDOWN_MESSAGE_TYPE = 'markdown' as const;
export const DEBOUNCE_THRESHOLD = 1_000;

export const MESSAGE_STYLE_V1 = 'v1' as const;
export const MESSAGE_STYLE_V2 = 'v2' as const;
export type MessageStyle = typeof MESSAGE_STYLE_V1 | typeof MESSAGE_STYLE_V2;

export const CAP_THEME_LIGHT = 'light' as const;
export const CAP_THEME_DARK = 'dark' as const;
export type CapTheme = typeof CAP_THEME_LIGHT | typeof CAP_THEME_DARK;

export const CAP_BUBBLE_RADIUS_SHARP = 'sharp' as const;
export const CAP_BUBBLE_RADIUS_SMALL = 'small' as const;
export const CAP_BUBBLE_RADIUS_MEDIUM = 'medium' as const;
export const CAP_BUBBLE_RADIUS_ROUND = 'round' as const;
export type CapBubbleRadius =
  | typeof CAP_BUBBLE_RADIUS_SHARP
  | typeof CAP_BUBBLE_RADIUS_SMALL
  | typeof CAP_BUBBLE_RADIUS_MEDIUM
  | typeof CAP_BUBBLE_RADIUS_ROUND;

export const CAP_DENSITY_COMPACT = 'compact' as const;
export const CAP_DENSITY_COMFORTABLE = 'comfortable' as const;
export const CAP_DENSITY_SPACIOUS = 'spacious' as const;
export type CapDensity =
  | typeof CAP_DENSITY_COMPACT
  | typeof CAP_DENSITY_COMFORTABLE
  | typeof CAP_DENSITY_SPACIOUS;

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
  ENABLE_FULLSCREEN: false,
  ENABLE_SETTINGS: false,
  SENDER_ID: '',
  WIDGET_ICON: '',
  INITIAL_PAYLOAD: '',
  SERVER_URL: '',
  REST_ENABLED: false,
  MESSAGE_STYLE: MESSAGE_STYLE_V2,
  CAP_THEME: CAP_THEME_LIGHT,
  CAP_BUBBLE_RADIUS: CAP_BUBBLE_RADIUS_MEDIUM,
  CAP_DENSITY: CAP_DENSITY_COMFORTABLE,
  CAP_BUBBLES: true,
};
