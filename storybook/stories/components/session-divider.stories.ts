/**
 * rasa-session-divider — Séparateur de session avec date/heure.
 * Ligne horizontale avec texte centré indiquant le début d'une session.
 *
 * Props disponibles :
 * - sessionStartDate  : Date de début de session (objet Date ou ISO string)
 * - sessionStartedText : Texte précédant la date (défaut: "Session started on")
 *
 * Référence bivwak : .cap-divider avec libellé date et heure.
 */
export default {
  title: 'Message Output Components/Session Divider',
  parameters: {
    docs: {
      story: { height: '60px' },
    },
  },
  argTypes: {
    sessionStartedText: {
      control: { type: 'text' },
      description: 'Texte précédant la date',
      defaultValue: 'Session started on',
    },
  },
};

export const Default = {
  render: (args) => `
    <rasa-session-divider
      session-started-text="${args.sessionStartedText}"
    ></rasa-session-divider>
    <script>
      (function() {
        var el = document.querySelector('rasa-session-divider');
        el.sessionStartDate = new Date();
      })();
    </script>`,
  args: {
    sessionStartedText: 'Session started on',
  },
};

export const FrenchLabel = {
  render: () => `
    <rasa-session-divider session-started-text="Session démarrée le"></rasa-session-divider>
    <script>
      (function() {
        var el = document.querySelector('rasa-session-divider');
        el.sessionStartDate = new Date('2026-08-28T09:14:00');
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-session-divider session-started-text="Conversation démarrée le"></rasa-session-divider>
    <script>
      (function() {
        var el = document.querySelector('rasa-session-divider');
        el.sessionStartDate = new Date('2026-08-28T09:14:00');
      })();
    </script>`,
};
