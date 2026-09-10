/**
 * rasa-typing-indicator — animation "le bot est en train d'écrire".
 * Aucune prop — s'affiche automatiquement dans un chat-message bot.
 */
export default {
  title: "Message Output Components/Typing Indicator",
  parameters: {
    docs: {
      story: { height: "80px" },
    },
  },
};

export const Default = {
  render: () => `<rasa-typing-indicator></rasa-typing-indicator>`,
};
