/**
 * rasa-notice-card — Carte notification affichée dans un message bot.
 * Liseré orange distinctif, pour les alertes et notifications importantes.
 *
 * Props disponibles :
 * - eyebrow        : Libellé catégorie (ex: "Notification") — couleur avertissement
 * - lead           : Titre principal en gras (ex: "Votre échéance de renouvellement approche")
 * - text           : Texte descriptif secondaire
 * - primaryLabel   : Libellé du bouton principal
 * - primaryUrl     : URL du bouton principal (optionnel)
 * - secondaryLabel : Libellé du bouton secondaire (vide pour masquer)
 * - secondaryUrl   : URL du bouton secondaire (optionnel)
 */
export default {
  title: 'Bivwak Components/Notice Card',
  argTypes: {
    eyebrow: {
      control: { type: 'text' },
      description: 'Libellé catégorie (ex: "Notification")',
      defaultValue: 'Notification',
    },
    lead: {
      control: { type: 'text' },
      description: 'Titre principal de la notification',
      defaultValue: 'Votre échéance de renouvellement approche (15 jours)',
    },
    text: {
      control: { type: 'text' },
      description: 'Texte descriptif secondaire',
      defaultValue: 'Contrat n° H-2026-004821 — prélèvement prévu le 11 septembre 2026.',
    },
    primaryLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton principal',
      defaultValue: "Gérer l'échéance",
    },
    primaryUrl: {
      control: { type: 'text' },
      description: 'URL du bouton principal (optionnel)',
      defaultValue: '',
    },
    secondaryLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton secondaire (vide pour masquer)',
      defaultValue: 'Plus tard',
    },
    secondaryUrl: {
      control: { type: 'text' },
      description: 'URL du bouton secondaire (optionnel)',
      defaultValue: '',
    },
  },
};

export const Default = {
  render: (args) => `
    <rasa-notice-card
      eyebrow="${args.eyebrow}"
      lead="${args.lead}"
      text="${args.text}"
      primary-label="${args.primaryLabel}"
      primary-url="${args.primaryUrl}"
      secondary-label="${args.secondaryLabel}"
      secondary-url="${args.secondaryUrl}"
    ></rasa-notice-card>`,
  args: {
    eyebrow: 'Notification',
    lead: 'Votre échéance de renouvellement approche (15 jours)',
    text: 'Contrat n° H-2026-004821 — prélèvement prévu le 11 septembre 2026.',
    primaryLabel: "Gérer l'échéance",
    primaryUrl: '',
    secondaryLabel: 'Plus tard',
    secondaryUrl: '',
  },
};

export const NoActions = {
  render: () => `
    <rasa-notice-card
      eyebrow="Information"
      lead="Votre contrat a été mis à jour"
      text="Les nouvelles conditions générales entrent en vigueur le 1er janvier 2027."
    ></rasa-notice-card>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-notice-card
      eyebrow="Notification"
      lead="Votre échéance de renouvellement approche (15 jours)"
      text="Contrat n° H-2026-004821 — prélèvement prévu le 11 septembre 2026."
      primary-label="Gérer l'échéance"
      secondary-label="Plus tard"
    ></rasa-notice-card>`,
};
