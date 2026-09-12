import { FunctionalComponent, h } from '@stencil/core';

import { configStore } from '../store/config-store';
import {
  CapBubbleRadius,
  CapDensity,
  CapTheme,
  CAP_THEME_DARK,
} from '../rasa-chatbot-widget/constants';

type MessengerProps = {
  isOpen: boolean;
  isFullScreen: boolean;
  enableFullscreen: boolean;
  enableSettings?: boolean;
  isSettingsPanelOpen?: boolean;
  onToggleSettingsPanel?: () => void;
  capTheme?: CapTheme;
  capBubbleRadius?: CapBubbleRadius;
  capDensity?: CapDensity;
  capBubbles?: boolean;
  onAppearanceChange?: (key: 'capTheme' | 'capBubbleRadius' | 'capDensity' | 'capBubbles', value: unknown) => void;
  toggleFullScreenMode: () => void;
  hasFeedback?: boolean;
  isFeedbackDismissing?: boolean;
};

export const Messenger: FunctionalComponent<MessengerProps> = (
  {
    isOpen,
    isFullScreen,
    enableFullscreen,
    enableSettings,
    isSettingsPanelOpen,
    onToggleSettingsPanel,
    capTheme,
    capBubbleRadius,
    capDensity,
    capBubbles,
    onAppearanceChange,
    toggleFullScreenMode,
    hasFeedback,
    isFeedbackDismissing,
  },
  children
) => {
  const Icon = isFullScreen ? 'rasa-icon-arrows-contract' : 'rasa-icon-arrows-expand';

  const SettingsPanel = enableSettings ? (
    <div
      class="settings-panel"
      hidden={!isSettingsPanelOpen}
      role="dialog"
      aria-label="Réglages"
    >
      <p class="settings-panel__title">Réglages</p>

      {/* Dark theme toggle */}
      <div class="settings-panel__row">
        <span class="settings-panel__label">Thème sombre</span>
        <button
          type="button"
          class="settings-switch"
          role="switch"
          aria-checked={String(capTheme === CAP_THEME_DARK)}
          aria-label="Thème sombre"
          onClick={() => onAppearanceChange && onAppearanceChange('capTheme', capTheme === CAP_THEME_DARK ? 'light' : 'dark')}
        ></button>
      </div>

      {/* Bubbles toggle */}
      <div class="settings-panel__row">
        <span class="settings-panel__label">Bulles</span>
        <button
          type="button"
          class="settings-switch"
          role="switch"
          aria-checked={String(!!capBubbles)}
          aria-label="Bulles"
          onClick={() => onAppearanceChange && onAppearanceChange('capBubbles', !capBubbles)}
        ></button>
      </div>

      {/* Radius segmented */}
      <div class="settings-panel__group">
        <span class="settings-panel__label">Arrondi</span>
        <div class="settings-segmented" role="group" aria-label="Arrondi">
          {(['sharp', 'small', 'medium', 'round'] as CapBubbleRadius[]).map(val => (
            <button
              type="button"
              class="settings-segmented__item"
              aria-pressed={String(capBubbleRadius === val)}
              onClick={() => onAppearanceChange && onAppearanceChange('capBubbleRadius', val)}
            >
              {{ sharp: 'Carré', small: 'Léger', medium: 'Moyen', round: 'Rond' }[val]}
            </button>
          ))}
        </div>
      </div>

      {/* Density segmented */}
      <div class="settings-panel__group">
        <span class="settings-panel__label">Densité</span>
        <div class="settings-segmented" role="group" aria-label="Densité">
          {(['compact', 'comfortable', 'spacious'] as CapDensity[]).map(val => (
            <button
              type="button"
              class="settings-segmented__item"
              aria-pressed={String(capDensity === val)}
              onClick={() => onAppearanceChange && onAppearanceChange('capDensity', val)}
            >
              {{ compact: 'Dense', comfortable: 'Normal', spacious: 'Aéré' }[val]}
            </button>
          ))}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div class={{
      'messenger': true,
      'messenger--fullscreen': isFullScreen,
      'messenger--open': isOpen,
      'messenger--with-feedback': hasFeedback,
      // Only present during the dismiss-down animation. The padding-bottom
      // transition is gated on this class so the popup's *entrance* (when
      // `--with-feedback` is added) makes room instantly, while the
      // *dismissal* slides smoothly in lock-step with the popup fade.
      'messenger--feedback-dismissing': isFeedbackDismissing,
    }}>
      <div class="messenger__header">
        <div>
          <rasa-text value={configStore().widgetTitle} disableParsing></rasa-text>
        </div>
        <div class="messenger__header__actions">
          {enableSettings && (
            <button
              type="button"
              class="messenger__header__btn-icon"
              aria-label="Paramètres du chat"
              aria-expanded={String(!!isSettingsPanelOpen)}
              onClick={onToggleSettingsPanel}
            >
              <rasa-icon-settings size={18}></rasa-icon-settings>
            </button>
          )}
          {enableFullscreen && (
            <button
              type="button"
              class="messenger__header__btn-icon"
              aria-label={isFullScreen ? 'Réduire la fenêtre de chat' : 'Agrandir la fenêtre de chat'}
              onClick={toggleFullScreenMode}
            >
              <Icon size={18}></Icon>
            </button>
          )}
        </div>
        {SettingsPanel}
      </div>
      <div class="messenger__content-wrapper">
        <div class="messenger__content">{children}</div>
      </div>
      <error-toast></error-toast>
      <rasa-chat-input></rasa-chat-input>
    </div>
  );
};
