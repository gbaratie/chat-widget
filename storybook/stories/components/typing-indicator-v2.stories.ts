/**
 * rasa-typing-indicator-v2 — Indicateur de frappe bivwak.
 * Trois points animés + libellé textuel accessible.
 * Respecte prefers-reduced-motion.
 *
 * Props disponibles :
 * - label : Texte affiché à côté des points animés
 *           Défaut : "Rédaction en cours…"
 *           Ex: "Consultation de vos garanties…", "L'assistant rédige…"
 */
export default {
  title: 'Message Output Components/Typing Indicator V2',
  parameters: {
    docs: {
      story: { height: '80px' },
    },
  },
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Texte affiché à côté des points animés (accessible via role="status")',
      defaultValue: 'Rédaction en cours\u2026',
    },
  },
};

export const Default = {
  render: (args) => `<rasa-typing-indicator-v2 label="${args.label}"></rasa-typing-indicator-v2>`,
  args: {
    label: 'Rédaction en cours\u2026',
  },
};

export const ConsultingGuarantees = {
  render: () => `<rasa-typing-indicator-v2 label="Consultation de vos garanties\u2026"></rasa-typing-indicator-v2>`,
};

export const ShortLabel = {
  render: () => `<rasa-typing-indicator-v2 label="En cours\u2026"></rasa-typing-indicator-v2>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `<rasa-typing-indicator-v2 label="Consultation de vos garanties\u2026"></rasa-typing-indicator-v2>`,
};
