/**
 * rasa-contact-card — Carte contact et canaux d'escalade.
 * Affiche un interlocuteur avec ses canaux de contact (callback, téléphone, agence, visio, chat).
 *
 * Props disponibles :
 * - name     : Nom de l'interlocuteur
 * - role     : Rôle et agence (ex: "Gestionnaire sinistres · agence de Lyon Part-Dieu")
 * - initials : Initiales pour l'avatar (ex: "TB")
 * - channels : JSON array des canaux
 *              Format : [{ name, delay?, advised?, disabled?, type? }]
 *              Types : callback | phone | agency | video | chat
 *
 * Events :
 * - channelClicked : émis au clic sur un canal avec { index, channel }
 */
export default {
  title: 'Bivwak Components/Contact Card',
  argTypes: {
    name: {
      control: { type: 'text' },
      description: 'Nom de l\'interlocuteur',
      defaultValue: 'Thomas Berger',
    },
    role: {
      control: { type: 'text' },
      description: 'Rôle et agence',
      defaultValue: 'Gestionnaire sinistres · agence de Lyon Part-Dieu',
    },
    initials: {
      control: { type: 'text' },
      description: 'Initiales pour l\'avatar (ex: "TB")',
      defaultValue: 'TB',
    },
    channels: {
      control: { type: 'object' },
      description: 'Canaux de contact [{ name, delay?, advised?, disabled?, type? }]',
    },
  },
};

const sampleChannels = [
  { name: 'Être rappelé — conseillé', delay: 'Sous 2 heures ouvrées, sans attente', advised: true, type: 'callback' },
  { name: 'Téléphone', delay: 'Attente estimée 12 min · 9 h – 18 h', type: 'phone' },
  { name: 'Rendez-vous en agence', delay: 'Premier créneau jeudi 4 septembre', type: 'agency' },
  { name: 'Visio', delay: 'Indisponible pour les dossiers sinistre', disabled: true, type: 'video' },
];

export const Default = {
  render: (args) => `
    <rasa-contact-card
      name="${args.name}"
      role="${args.role}"
      initials="${args.initials}"
    ></rasa-contact-card>`,
  args: {
    name: 'Thomas Berger',
    role: 'Gestionnaire sinistres · agence de Lyon Part-Dieu',
    initials: 'TB',
  },
};

export const WithChannels = {
  render: () => `
    <rasa-contact-card id="cc1"
      name="Thomas Berger"
      role="Gestionnaire sinistres · agence de Lyon Part-Dieu"
      initials="TB"
    ></rasa-contact-card>
    <script>
      (function() {
        var el = document.getElementById('cc1');
        el.channels = ${JSON.stringify(sampleChannels)};
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-contact-card id="cc2"
      name="Thomas Berger"
      role="Gestionnaire sinistres · agence de Lyon Part-Dieu"
      initials="TB"
    ></rasa-contact-card>
    <script>
      (function() {
        var el = document.getElementById('cc2');
        el.channels = [
          { name: 'Être rappelé — conseillé', delay: 'Sous 2 heures ouvrées, sans attente', advised: true, type: 'callback' },
          { name: 'Téléphone', delay: 'Attente estimée 12 min · 9 h – 18 h', type: 'phone' },
          { name: 'Rendez-vous en agence', delay: 'Premier créneau jeudi 4 septembre', type: 'agency' },
          { name: 'Visio', delay: 'Indisponible pour les dossiers sinistre', disabled: true, type: 'video' }
        ];
      })();
    </script>`,
};
