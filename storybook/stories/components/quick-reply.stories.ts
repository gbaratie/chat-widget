/**
 * rasa-quick-reply — message bot avec boutons de réponse rapide.
 * Prop `message`: objet QuickReplyMessage (sérialisé en JSON via l'attribut)
 *   { text, replies: [{ text, reply, isSelected? }], sender, timestamp }
 * Prop `quick-reply-id`: identifiant unique pour désactiver les boutons après sélection
 * Prop `element-key`: position du message dans la liste (pour l'événement quickReplySelected)
 * Prop `is-history`: true = boutons désactivés (message historique)
 *
 * Note : la prop `message` est un objet — on la passe via une propriété JS, pas un attribut HTML.
 */
export default {
  title: 'Message Output Components/Quick Reply',
  parameters: {
    docs: {
      story: { height: '200px' },
    },
  },
  argTypes: {
    text: {
      control: { type: 'text' },
      description: 'Texte du message bot précédant les boutons',
      defaultValue: 'Comment puis-je vous aider ?',
    },
    isHistory: {
      control: { type: 'boolean' },
      description: 'true = message historique (boutons désactivés)',
      defaultValue: false,
    },
  },
};

const setMessageProp = (elementId: string, message: object) => {
  // Storybook renders HTML strings; we need a small script to set the object prop after mount.
  return `
    <rasa-quick-reply id="${elementId}" quick-reply-id="story-qr-1" element-key="0"></rasa-quick-reply>
    <script>
      (function() {
        var el = document.getElementById('${elementId}');
        if (el) { el.message = ${JSON.stringify(message)}; }
        else { document.addEventListener('DOMContentLoaded', function() {
          document.getElementById('${elementId}').message = ${JSON.stringify(message)};
        }); }
      })();
    </script>`;
};

export const WithButtons = {
  render: () => setMessageProp('qr-default', {
    text: "How would you like to proceed?",
    sender: "bot",
    timestamp: new Date(),
    replies: [
      { text: "File a claim", reply: "file_claim", isSelected: false },
      { text: "Check coverage", reply: "check_coverage", isSelected: false },
      { text: "Talk to an agent", reply: "talk_agent", isSelected: false },
    ],
  }),
};

export const WithLinkButton = {
  render: () => setMessageProp('qr-links', {
    text: "Here are some useful resources:",
    sender: "bot",
    timestamp: new Date(),
    replies: [
      { text: "Visit our website", reply: "https://example.com", isSelected: false },
      { text: "Contact support", reply: "mailto:support@example.com", isSelected: false },
    ],
  }),
};

export const AsHistory = {
  render: () => `
    <rasa-quick-reply id="qr-history" quick-reply-id="story-qr-hist" element-key="0" is-history="true"></rasa-quick-reply>
    <script>
      (function() {
        var el = document.getElementById('qr-history');
        el.message = ${JSON.stringify({
          text: "What do you need help with?",
          sender: "bot",
          timestamp: new Date(),
          replies: [
            { text: "Billing", reply: "billing", isSelected: true },
            { text: "Claims", reply: "claims", isSelected: false },
          ],
        })};
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html (cap-chips--attached) */
export const FullContent = {
  render: () => `
    <rasa-quick-reply id="qr-full" quick-reply-id="story-qr-full" element-key="0"></rasa-quick-reply>
    <script>
      (function() {
        var el = document.getElementById('qr-full');
        el.message = {
          text: 'Votre contrat Formule Habitation Confort couvre l\'incendie, le dégât d\'eau, le vol et le bris de glace.',
          sender: 'bot',
          timestamp: new Date(),
          replies: [
            { text: 'Mes contrats', reply: 'mes_contrats', isSelected: false },
            { text: 'Déclarer un sinistre', reply: 'declarer_sinistre', isSelected: false },
            { text: 'Attestation', reply: 'attestation', isSelected: false }
          ]
        };
      })();
    </script>`,
};
