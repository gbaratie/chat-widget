/**
 * rasa-typing-indicator-v2 — indicateur de frappe bivwak.
 *
 * 3 points animés (rebond vertical) + libellé texte avec animation shimmer.
 * Prop `label` : texte affiché à côté des points (défaut : "Rédaction en cours…").
 *
 * Basé sur .cap-typing de bivwak-components/chatbot-widget.css (section 10).
 * Respecte prefers-reduced-motion : animations désactivées si demandé.
 */
export default {
  title: "Message Output Components/Typing Indicator V2",
  parameters: {
    docs: {
      story: { height: "80px" },
    },
  },
};

export const Default = {
  render: () => `<rasa-typing-indicator-v2></rasa-typing-indicator-v2>`,
};

export const CustomLabel = {
  render: () => `<rasa-typing-indicator-v2 label="Consultation de vos garanties\u2026"></rasa-typing-indicator-v2>`,
};

export const ShortLabel = {
  render: () => `<rasa-typing-indicator-v2 label="En cours\u2026"></rasa-typing-indicator-v2>`,
};
