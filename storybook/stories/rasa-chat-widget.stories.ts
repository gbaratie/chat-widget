import {
  extractArgTypes,
  extractComponentDescription,
} from "../addons/doc-stenciljs";
import { styleTokens } from "../addons/doc-style-tokens";
import { renderWithAttributes } from "../utils/renderWithAttributes";

const tableBackend = { category: "Backend Settings" };
const tableHighLevel = { category: "High-Level Customization" };
const tableFeatures = { category: "Features" };

// Default export for Storybook
export default {
  title: "Widget/Rasa Chat Widget",
  component: "rasa-chatbot-widget",
  parameters: {
    docs: {
      extractArgTypes,
      extractComponentDescription,
      story: {
        height: "900px",
      },
    },
  },
  argTypes: {
    // ── Backend Settings ──────────────────────────────────────────────
    serverUrl: { table: tableBackend },
    authenticationToken: { table: tableBackend },
    restEnabled: { table: tableBackend },
    senderId: { table: tableBackend },
    initialPayload: { table: tableBackend },

    // ── High-Level Customization ──────────────────────────────────────
    widgetTitle: { table: tableHighLevel },
    widgetIcon: { table: tableHighLevel },
    botIcon: { table: tableHighLevel },
    fontFamily: { table: tableHighLevel },

    // ── Features ──────────────────────────────────────────────────────
    autoOpen: { table: tableFeatures },
    enableFullscreen: { table: tableFeatures },
    enableSettings: { table: tableFeatures },
    capTheme: { table: tableFeatures },
    capBubbleRadius: { table: tableFeatures },
    capDensity: { table: tableFeatures },
    capBubbles: { table: tableFeatures },
    displayTimestamp: { table: tableFeatures },
    messageTimestamp: { table: tableFeatures },
    messageDelay: { table: tableFeatures },
    streamMessages: { table: tableFeatures },
    messageStyle: { table: tableFeatures },
    enableFeedback: { table: tableFeatures },
    feedbackQuestionText: { table: tableFeatures },
    feedbackThankYouText: { table: tableFeatures },
    sessionStartedText: { table: tableFeatures },
    errorMessage: { table: tableFeatures },
    inputMessagePlaceholder: { table: tableFeatures },

    // ── Style tokens (categories set in doc-style-tokens/index.ts) ────
    ...styleTokens,
  },
  render: renderWithAttributes("rasa-chatbot-widget"),
};

const Template = (args) => renderWithAttributes("rasa-chatbot-widget")(args);

// Export the story
export const Playground = Template.bind({});
Playground.args = {
  serverUrl: 'http://localhost:5005',
  restEnabled: true,
};
