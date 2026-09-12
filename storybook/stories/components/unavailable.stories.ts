/**
 * rasa-unavailable — Message d'indisponibilité du service chatbot.
 * 3 types distincts avec icône propre, titre, texte explicatif et quand réessayer.
 *
 * Props disponibles :
 * - type     : outage (panne) | maintenance | quota (limite atteinte)
 * - heading  : Titre du message
 * - text     : Texte explicatif
 * - when     : Quand le service reprend (ex: "Réessayez dans quelques minutes")
 * - ctaLabel : Libellé du bouton d'action (vide pour masquer)
 *
 * Events :
 * - actionClicked : émis au clic sur le bouton
 */
export default {
  title: 'Bivwak Components/Unavailable',
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['outage', 'maintenance', 'quota'],
      description: 'Type d\'indisponibilité (outage | maintenance | quota)',
      defaultValue: 'outage',
    },
    heading: {
      control: { type: 'text' },
      description: 'Titre du message',
      defaultValue: "L'assistant est momentanément indisponible",
    },
    text: {
      control: { type: 'text' },
      description: 'Texte explicatif',
      defaultValue: 'Vos échanges précédents sont conservés. Rien de ce que vous avez envoyé n\'est perdu.',
    },
    when: {
      control: { type: 'text' },
      description: 'Indication temporelle (quand réessayer)',
      defaultValue: 'Réessayez dans quelques minutes',
    },
    ctaLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton d\'action (vide pour masquer)',
      defaultValue: 'Réessayer',
    },
  },
};

export const Default = {
  render: (args) => `
    <rasa-unavailable
      type="${args.type}"
      heading="${args.heading}"
      text="${args.text}"
      when="${args.when}"
      cta-label="${args.ctaLabel}"
    ></rasa-unavailable>`,
  args: {
    type: 'outage',
    heading: "L'assistant est momentanément indisponible",
    text: "Vos échanges précédents sont conservés. Rien de ce que vous avez envoyé n'est perdu.",
    when: 'Réessayez dans quelques minutes',
    ctaLabel: 'Réessayer',
  },
};

export const Maintenance = {
  render: () => `
    <rasa-unavailable
      type="maintenance"
      heading="Maintenance en cours"
      text="L'assistant est mis à jour. Vos contrats et vos documents restent accessibles depuis votre espace client."
      when="Retour prévu aujourd'hui à 18 h"
      cta-label="Accéder à mon espace"
    ></rasa-unavailable>`,
};

export const QuotaReached = {
  render: () => `
    <rasa-unavailable
      type="quota"
      heading="Vous avez atteint la limite de questions"
      text="Cette limite protège le service aux heures de forte affluence."
      when="Nouvelles questions possibles à partir de 15 h 20"
    ></rasa-unavailable>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html (3 variantes) */
export const FullContent = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:16px">
      <rasa-unavailable
        type="outage"
        heading="L'assistant est momentanément indisponible"
        text="Vos échanges précédents sont conservés. Rien de ce que vous avez envoyé n'est perdu."
        when="Réessayez dans quelques minutes"
        cta-label="Réessayer"
      ></rasa-unavailable>
      <rasa-unavailable
        type="maintenance"
        heading="Maintenance en cours"
        text="L'assistant est mis à jour. Vos contrats et vos documents restent accessibles depuis votre espace client."
        when="Retour prévu aujourd'hui à 18 h"
        cta-label="Accéder à mon espace"
      ></rasa-unavailable>
      <rasa-unavailable
        type="quota"
        heading="Vous avez atteint la limite de questions"
        text="Cette limite protège le service aux heures de forte affluence."
        when="Nouvelles questions possibles à partir de 15 h 20"
      ></rasa-unavailable>
    </div>`,
};
