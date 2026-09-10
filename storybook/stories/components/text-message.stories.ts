/**
 * rasa-text-message — bulle de texte bot ou utilisateur.
 * Prop `sender`: "bot" | "user"
 * Prop `value`: texte du message
 * Prop `is-history`: true = message depuis l'historique (lecture seule)
 */
export default {
  title: "Message Output Components/Text Message",
  parameters: {
    docs: {
      story: { height: "100px" },
    },
  },
};

export const BotMessage = {
  render: () => `<rasa-text-message sender="bot" value="Hello! How can I help you today?"></rasa-text-message>`,
};

export const UserMessage = {
  render: () => `<rasa-text-message sender="user" value="I need help with my account."></rasa-text-message>`,
};

export const BotMessageFromHistory = {
  render: () => `<rasa-text-message sender="bot" value="This is a replayed message from a previous session." is-history="true"></rasa-text-message>`,
};
