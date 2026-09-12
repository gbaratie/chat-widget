/**
 * rasa-deep-link — Lien profond vers un outil interne.
 * Émet une intention (data-cap-intent) — jamais une URL réelle.
 * L'application hôte résout l'intention vers l'URL appropriée.
 *
 * Props disponibles :
 * - links : JSON array [{ label, target?, intent, disabled?, iconType? }]
 *           intent : identifiant outil interne (ex: "crm.open-contact")
 *           target : texte descriptif (ex: "Contact n° C-2026-004821")
 *           disabled : true si l'outil n'est pas disponible
 *           Passer via JS setter.
 *
 * Events :
 * - deepLinkClicked : { intent, item } — émis au clic
 */
export default {
  title: 'Bivwak Components/Deep Link',
  argTypes: {
    links: {
      control: { type: 'object' },
      description: 'Liens profonds [{ label, target?, intent, disabled?, iconType? }]',
    },
  },
};

export const Default = {
  render: () => `
    <rasa-deep-link id="dl1"></rasa-deep-link>
    <script>
      (function() {
        var el = document.getElementById('dl1');
        el.links = [
          { label: 'Ouvrir la fiche client dans le CRM', target: 'Contact n° C-2026-004821', intent: 'crm.open-contact', iconType: 'contact' }
        ];
      })();
    </script>`,
};

export const MultipleLinks = {
  render: () => `
    <rasa-deep-link id="dl2"></rasa-deep-link>
    <script>
      (function() {
        var el = document.getElementById('dl2');
        el.links = [
          { label: 'Ouvrir la fiche client dans le CRM', target: 'Contact n° C-2026-004821', intent: 'crm.open-contact', iconType: 'contact' },
          { label: "Ouvrir l'outil de facturation", target: 'Non déployé dans votre pays', intent: 'billing.open-invoice', disabled: true }
        ];
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-deep-link id="dl3"></rasa-deep-link>
    <script>
      (function() {
        var el = document.getElementById('dl3');
        el.links = [
          { label: 'Ouvrir la fiche client dans le CRM', target: 'Contact n° C-2026-004821', intent: 'crm.open-contact', iconType: 'contact' },
          { label: "Ouvrir l'outil de facturation", target: 'Non déployé dans votre pays', intent: 'billing.open-invoice', disabled: true }
        ];
      })();
    </script>`,
};
