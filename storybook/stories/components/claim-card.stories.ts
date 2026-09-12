/**
 * rasa-claim-card — Carte de suivi de sinistre avec badge de statut.
 *
 * Props disponibles :
 * - ref          : Référence du dossier (ex: "Sinistre n° S-2026-000312")
 * - claimTitle   : Titre du sinistre (ex: "Dégât des eaux — salle de bains")
 * - status       : Statut — progress | success | info | warning | error | neutral
 * - statusLabel  : Libellé textuel du badge
 * - meta         : JSON array de strings (ex: ["Ouvert le 28 août 2026", "Contrat H-2026-004821"])
 * - steps        : JSON array d'étapes [{ label, note?, now?, status }] (utilise rasa-steps en interne)
 * - ctaLabel     : Libellé du bouton d'action
 * - ctaUrl       : URL du bouton (optionnel)
 */
export default {
  title: 'Bivwak Components/Claim Card',
  argTypes: {
    ref: {
      control: { type: 'text' },
      description: 'Référence du dossier',
      defaultValue: 'Sinistre n° S-2026-000312',
    },
    claimTitle: {
      control: { type: 'text' },
      description: 'Titre du sinistre',
      defaultValue: 'Dégât des eaux — salle de bains',
    },
    status: {
      control: { type: 'select' },
      options: ['progress', 'success', 'info', 'warning', 'error', 'neutral'],
      description: 'Statut du badge (progress | success | info | warning | error | neutral)',
      defaultValue: 'progress',
    },
    statusLabel: {
      control: { type: 'text' },
      description: 'Libellé textuel du badge de statut',
      defaultValue: 'En cours',
    },
    ctaLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton d\'action (vide pour masquer)',
      defaultValue: 'Suivre le dossier',
    },
    ctaUrl: {
      control: { type: 'text' },
      description: 'URL du bouton (optionnel)',
      defaultValue: '',
    },
  },
};

export const Default = {
  render: (args) => `
    <rasa-claim-card
      claim-ref="${args.ref}"
      claim-title="${args.claimTitle}"
      status="${args.status}"
      status-label="${args.statusLabel}"
      cta-label="${args.ctaLabel}"
      cta-url="${args.ctaUrl}"
    ></rasa-claim-card>`,
  args: {
    ref: 'Sinistre n° S-2026-000312',
    claimTitle: 'Dégât des eaux — salle de bains',
    status: 'progress',
    statusLabel: 'En cours',
    ctaLabel: 'Suivre le dossier',
    ctaUrl: '',
  },
};

export const WithMeta = {
  render: () => `
    <rasa-claim-card id="cc1"
      claim-ref="Sinistre n° S-2026-000312"
      claim-title="Dégât des eaux — salle de bains"
      status="progress"
      status-label="En cours"
      cta-label="Suivre le dossier"
    ></rasa-claim-card>
    <script>
      (function() {
        var el = document.getElementById('cc1');
        el.meta = ['Ouvert le 28 août 2026', 'Contrat H-2026-004821'];
      })();
    </script>`,
};

export const WithDetailedTracking = {
  render: () => `
    <rasa-claim-card id="cc2"
      claim-ref="Sinistre n° S-2026-000312"
      claim-title="Dégât des eaux — salle de bains"
      status="progress"
      status-label="En cours"
    ></rasa-claim-card>
    <script>
      (function() {
        var el = document.getElementById('cc2');
        el.steps = [
          { label: 'Déclaration enregistrée', note: '28 août, 09:14', status: 'done' },
          { label: 'Expertise en cours', now: 'Étape en cours', status: 'current' },
          { label: 'Indemnisation', status: 'todo' }
        ];
      })();
    </script>`,
};

export const ClosedClaim = {
  render: () => `
    <rasa-claim-card
      claim-ref="Sinistre n° S-2025-001540"
      claim-title="Bris de glace — véhicule"
      status="success"
      status-label="Clos"
      cta-label="Voir le récapitulatif"
    ></rasa-claim-card>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html (suivi détaillé) */
export const FullContent = {
  render: () => `
    <rasa-claim-card id="cc3"
      claim-ref="Sinistre n° S-2026-000312"
      claim-title="Dégât des eaux — salle de bains"
      status="progress"
      status-label="En cours"
    ></rasa-claim-card>
    <script>
      (function() {
        var el = document.getElementById('cc3');
        el.steps = [
          { label: 'Déclaration enregistrée', note: '28 août, 09:14', status: 'done' },
          { label: 'Expertise en cours', now: 'Étape en cours', status: 'current' },
          { label: 'Indemnisation', status: 'todo' }
        ];
      })();
    </script>`,
};
