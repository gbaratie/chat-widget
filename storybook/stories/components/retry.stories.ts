/**
 * rasa-retry — Composant d'erreur avec relance.
 * Indique ce qui a échoué et propose une action de relance ou d'escalade.
 *
 * Props disponibles :
 * - state        : État — idle (relance possible) | retrying | exhausted (épuisé)
 * - message      : Message principal (ex: "La réponse n'a pas abouti.")
 * - hint         : Texte d'aide contextuel
 * - attempts     : Numéro de la tentative en cours (ex: 1)
 * - maxAttempts  : Nombre maximum de tentatives (ex: 3)
 * - errorDetail  : Détail technique replié dans <details> (exhausted uniquement)
 * - retryLabel   : Libellé du bouton de relance
 * - escalateLabel: Libellé du bouton d'escalade (état exhausted)
 *
 * Events :
 * - retryClicked    : émis au clic sur le bouton de relance
 * - escalateClicked : émis au clic sur le bouton d'escalade
 */
export default {
  title: 'Bivwak Components/Retry',
  argTypes: {
    state: {
      control: { type: 'select' },
      options: ['idle', 'retrying', 'exhausted'],
      description: 'État du composant (idle | retrying | exhausted)',
      defaultValue: 'idle',
    },
    message: {
      control: { type: 'text' },
      description: 'Message principal',
      defaultValue: "La réponse n'a pas abouti.",
    },
    hint: {
      control: { type: 'text' },
      description: 'Texte d\'aide contextuel',
      defaultValue: "Votre question a bien été reçue ; c'est la génération qui s'est interrompue.",
    },
    attempts: {
      control: { type: 'number' },
      description: 'Numéro de tentative en cours',
      defaultValue: 1,
    },
    maxAttempts: {
      control: { type: 'number' },
      description: 'Nombre max de tentatives',
      defaultValue: 3,
    },
    retryLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton de relance',
      defaultValue: 'Réessayer',
    },
    escalateLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton d\'escalade (état exhausted)',
      defaultValue: 'Contacter un conseiller',
    },
  },
};

export const Default = {
  render: (args) => `
    <rasa-retry
      state="${args.state}"
      message="${args.message}"
      hint="${args.hint}"
      attempts="${args.attempts}"
      max-attempts="${args.maxAttempts}"
      retry-label="${args.retryLabel}"
      escalate-label="${args.escalateLabel}"
    ></rasa-retry>`,
  args: {
    state: 'idle',
    message: "La réponse n'a pas abouti.",
    hint: "Votre question a bien été reçue ; c'est la génération qui s'est interrompue. Rien n'a été perdu.",
    attempts: 1,
    maxAttempts: 3,
    retryLabel: 'Réessayer',
    escalateLabel: 'Contacter un conseiller',
  },
};

export const Retrying = {
  render: () => `
    <rasa-retry
      state="retrying"
      message="Nouvelle tentative en cours…"
      attempts="2"
      max-attempts="3"
    ></rasa-retry>`,
};

export const Exhausted = {
  render: () => `
    <rasa-retry
      state="exhausted"
      message="Le service ne répond pas après trois tentatives."
      hint="Un conseiller peut traiter votre demande directement, sans que vous ayez à la ressaisir."
      attempts="3"
      max-attempts="3"
      escalate-label="Contacter un conseiller"
      error-detail="HTTP 503 — Service Unavailable (timeout: 30000ms)"
    ></rasa-retry>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:16px">
      <rasa-retry
        state="idle"
        message="La réponse n'a pas abouti."
        hint="Votre question a bien été reçue ; c'est la génération qui s'est interrompue. Rien n'a été perdu."
        attempts="1"
        max-attempts="3"
        retry-label="Réessayer"
      ></rasa-retry>
      <rasa-retry
        state="retrying"
        message="Nouvelle tentative en cours…"
        attempts="2"
        max-attempts="3"
      ></rasa-retry>
      <rasa-retry
        state="exhausted"
        message="Le service ne répond pas après trois tentatives."
        hint="Un conseiller peut traiter votre demande directement, sans que vous ayez à la ressaisir."
        attempts="3"
        max-attempts="3"
        escalate-label="Contacter un conseiller"
        error-detail="HTTP 503 — Service Unavailable"
      ></rasa-retry>
    </div>`,
};
