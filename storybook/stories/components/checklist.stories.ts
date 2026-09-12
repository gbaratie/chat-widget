/**
 * rasa-checklist — Checklist de pièces d'un dossier affichée dans un message bot.
 *
 * Props disponibles :
 * - items   : Tableau JSON des pièces
 *             Format : [{ label: string, note?: string, status: 'done'|'todo'|'rejected', actionLabel?: string }]
 *             Passer via JS setter (pas attribut HTML) car c'est un tableau.
 * - summary : Texte résumé affiché sous la liste (ex: "2 sur 3 · plus qu'un document")
 *             Si vide, calculé automatiquement.
 */
export default {
  title: 'Bivwak Components/Checklist',
  argTypes: {
    items: {
      control: { type: 'object' },
      description: 'Pièces du dossier [{ label, note?, status, actionLabel? }]',
    },
    summary: {
      control: { type: 'text' },
      description: 'Texte résumé (auto-calculé si vide)',
      defaultValue: '',
    },
  },
};

const sampleItems = [
  { label: 'Constat amiable signé', note: 'Reçu le 28 août', status: 'done' },
  { label: 'Facture du plombier', note: 'Attendue pour clôturer le dossier', status: 'todo', actionLabel: 'Ajouter' },
  { label: "Relevé d'identité bancaire", note: 'Illisible — merci d\'envoyer un nouveau document', status: 'rejected', actionLabel: 'Remplacer' },
];

export const Default = {
  render: () => `
    <rasa-checklist id="cl1" summary="2 sur 3 · plus qu'un document"></rasa-checklist>
    <script>
      (function() {
        var el = document.getElementById('cl1');
        el.items = ${JSON.stringify(sampleItems)};
      })();
    </script>`,
};

export const AllDone = {
  render: () => `
    <rasa-checklist id="cl2" summary="3 sur 3 · dossier complet"></rasa-checklist>
    <script>
      (function() {
        var el = document.getElementById('cl2');
        el.items = [
          { label: 'Constat amiable signé', note: 'Reçu le 28 août', status: 'done' },
          { label: 'Facture du plombier', note: 'Reçue le 29 août', status: 'done' },
          { label: "Relevé d'identité bancaire", note: 'Reçu le 30 août', status: 'done' }
        ];
      })();
    </script>`,
};

export const AllPending = {
  render: () => `
    <rasa-checklist id="cl3"></rasa-checklist>
    <script>
      (function() {
        var el = document.getElementById('cl3');
        el.items = [
          { label: 'Constat amiable', status: 'todo', actionLabel: 'Ajouter' },
          { label: 'Facture du réparateur', status: 'todo', actionLabel: 'Ajouter' },
          { label: "Relevé d'identité bancaire", status: 'todo', actionLabel: 'Ajouter' }
        ];
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-checklist id="cl4" summary="2 sur 3 · plus qu'un document"></rasa-checklist>
    <script>
      (function() {
        var el = document.getElementById('cl4');
        el.items = [
          { label: 'Constat amiable signé', note: 'Reçu le 28 août', status: 'done' },
          { label: 'Facture du plombier', note: 'Attendue pour clôturer le dossier', status: 'todo', actionLabel: 'Ajouter' },
          { label: "Relevé d'identité bancaire", note: 'Illisible — merci d\'envoyer un nouveau document', status: 'rejected', actionLabel: 'Remplacer' }
        ];
      })();
    </script>`,
};
