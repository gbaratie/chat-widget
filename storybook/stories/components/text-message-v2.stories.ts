/**
 * rasa-text-message-v2 — bulle de texte bivwak (avatar + bulle arrondie).
 *
 * Basé sur .cap-msg / .cap-bubble de bivwak-components/chatbot-widget.css (section 6).
 * Prop `sender`: "bot" | "user"
 * Prop `value`: texte du message
 * Prop `is-history`: true = message depuis l'historique (lecture seule)
 *
 * La variante bot affiche un avatar circulaire à gauche (icône botIcon ou initiales "AI").
 * La variante user affiche un avatar "ME" à droite.
 *
 * Référence HTML (bivwak-components/index.html, section "Messages et avatars") :
 *
 * <div class="cap-msg cap-msg--user">
 *   <span class="cap-avatar cap-avatar--user" aria-hidden="true">ME</span>
 *   <p class="cap-bubble cap-bubble--user">Bonjour, quelles garanties couvre mon contrat ?</p>
 * </div>
 * <div class="cap-msg cap-msg--bot">
 *   <span class="cap-avatar cap-avatar--bot" aria-hidden="true">
 *     <img src="assets/open-innovation-mark.svg" alt="">
 *   </span>
 *   <div class="cap-msg__body">
 *     <p class="cap-bubble cap-bubble--bot">Votre contrat <strong>Formule Habitation Confort</strong>…</p>
 *   </div>
 * </div>
 */
export default {
  title: "Message Output Components/Text Message V2",
  parameters: {
    docs: {
      story: { height: "120px" },
    },
  },
};

export const BotMessage = {
  render: () => `<rasa-text-message-v2 sender="bot" value="Votre contrat Formule Habitation Confort couvre l'incendie, le dégât d'eau, le vol et le bris de glace, avec une assistance dépannage 24 h/24."></rasa-text-message-v2>`,
};

export const UserMessage = {
  render: () => `<rasa-text-message-v2 sender="user" value="Bonjour, quelles garanties couvre mon contrat habitation ?"></rasa-text-message-v2>`,
};

export const BotMessageFromHistory = {
  render: () => `<rasa-text-message-v2 sender="bot" value="Ceci est un message rejoué depuis une session précédente." is-history="true"></rasa-text-message-v2>`,
};

export const FullContent = {
  parameters: {
    docs: {
      story: { height: "240px" },
    },
  },
  render: () => `
    <div style="display:flex;flex-direction:column;gap:12px;padding:16px;">
      <rasa-text-message-v2 sender="user" value="Bonjour, quelles garanties couvre mon contrat habitation ?"></rasa-text-message-v2>
      <rasa-text-message-v2 id="bot-full" sender="bot"></rasa-text-message-v2>
    </div>
    <script>
      (function() {
        var el = document.getElementById('bot-full');
        el.value = "Votre contrat <strong>Formule Habitation Confort</strong> couvre l\u2019incendie, le d\u00e9g\u00e2t d\u2019eau, le vol et le bris de glace, avec une assistance d\u00e9pannage 24\u00a0h/24.";
      })();
    </script>`,
};
