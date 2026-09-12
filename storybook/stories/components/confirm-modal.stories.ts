/**
 * rasa-confirm-modal — Modal de confirmation avant action irréversible.
 * Repose sur du HTML pur (pas de <dialog> — rendu inline dans le fil).
 *
 * Props disponibles :
 * - heading            : Titre de la modal
 * - text               : Texte explicatif
 * - variant            : default | danger (bordure rouge, bouton rouge)
 * - confirmLabel       : Libellé du bouton de confirmation
 * - cancelLabel        : Libellé du bouton d'annulation
 * - fieldLabel         : Libellé du champ optionnel (ex: commentaire de dislike)
 * - fieldPlaceholder   : Placeholder du champ optionnel
 *
 * Events :
 * - confirmed  : { fieldValue? } — émis à la confirmation
 * - cancelled  : émis à l'annulation
 */
export default {
  title: 'Bivwak Components/Confirm Modal',
  argTypes: {
    heading: {
      control: { type: 'text' },
      description: 'Titre de la modal',
      defaultValue: 'Envoyer votre déclaration ?',
    },
    text: {
      control: { type: 'text' },
      description: 'Texte explicatif',
      defaultValue: 'Elle sera transmise au service sinistres avec les deux pièces jointes.',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'danger'],
      description: 'Variante (default = primaire, danger = rouge)',
      defaultValue: 'default',
    },
    confirmLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton de confirmation',
      defaultValue: 'Envoyer',
    },
    cancelLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton d\'annulation',
      defaultValue: 'Annuler',
    },
    fieldLabel: {
      control: { type: 'text' },
      description: 'Libellé du champ optionnel (vide pour masquer)',
      defaultValue: '',
    },
    fieldPlaceholder: {
      control: { type: 'text' },
      description: 'Placeholder du champ optionnel',
      defaultValue: '',
    },
  },
};

export const Default = {
  render: (args) => `
    <rasa-confirm-modal
      heading="${args.heading}"
      text="${args.text}"
      variant="${args.variant}"
      confirm-label="${args.confirmLabel}"
      cancel-label="${args.cancelLabel}"
      field-label="${args.fieldLabel}"
      field-placeholder="${args.fieldPlaceholder}"
    ></rasa-confirm-modal>`,
  args: {
    heading: 'Envoyer votre déclaration ?',
    text: 'Elle sera transmise au service sinistres avec les deux pièces jointes. Vous pourrez suivre son avancement, mais plus la modifier.',
    variant: 'default',
    confirmLabel: 'Envoyer',
    cancelLabel: 'Annuler',
    fieldLabel: '',
    fieldPlaceholder: '',
  },
};

export const Danger = {
  render: () => `
    <rasa-confirm-modal
      heading="Supprimer cette conversation ?"
      text="Les 14 messages et les 3 documents partagés seront effacés définitivement. Cette action ne peut pas être annulée."
      variant="danger"
      confirm-label="Supprimer définitivement"
      cancel-label="Annuler"
    ></rasa-confirm-modal>`,
};

export const WithField = {
  render: () => `
    <rasa-confirm-modal
      heading="Pourquoi cette réponse ne convient-elle pas ?"
      text="Votre commentaire est optionnel et aide à améliorer l'assistant."
      confirm-label="Envoyer mon retour"
      cancel-label="Passer"
      field-label="Votre commentaire (optionnel)"
      field-placeholder="Décrivez ce qui ne convient pas…"
    ></rasa-confirm-modal>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html (3 variantes) */
export const FullContent = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:16px">
      <rasa-confirm-modal
        heading="Envoyer votre déclaration ?"
        text="Elle sera transmise au service sinistres avec les deux pièces jointes. Vous pourrez suivre son avancement, mais plus la modifier."
        confirm-label="Envoyer"
        cancel-label="Annuler"
      ></rasa-confirm-modal>
      <rasa-confirm-modal
        heading="Supprimer cette conversation ?"
        text="Les 14 messages et les 3 documents partagés seront effacés définitivement. Cette action ne peut pas être annulée."
        variant="danger"
        confirm-label="Supprimer définitivement"
        cancel-label="Annuler"
      ></rasa-confirm-modal>
      <rasa-confirm-modal
        heading="Pourquoi cette réponse ne convient-elle pas ?"
        text="Votre commentaire est optionnel et aide à améliorer l'assistant."
        confirm-label="Envoyer mon retour"
        cancel-label="Passer"
        field-label="Votre commentaire (optionnel)"
        field-placeholder="Décrivez ce qui ne convient pas…"
      ></rasa-confirm-modal>
    </div>`,
};
