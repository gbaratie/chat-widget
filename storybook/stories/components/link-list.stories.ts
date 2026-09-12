/**
 * rasa-link-list — Liste de liens externes ou internes citée par le bot.
 * Chaque lien affiche une icône document, le libellé, le domaine, et une flèche.
 *
 * Props disponibles :
 * - heading : Titre de la liste (ex: "Pages utiles")
 * - links   : JSON array de liens
 *             Format : [{ label: string, domain?: string, href: string }]
 *             Passer via JS setter (pas attribut HTML) car c'est un tableau.
 */
export default {
  title: 'Bivwak Components/Link List',
  argTypes: {
    heading: {
      control: { type: 'text' },
      description: 'Titre affiché au-dessus de la liste',
      defaultValue: 'Pages utiles',
    },
    links: {
      control: { type: 'object' },
      description: 'Liens [{ label, domain?, href }]',
    },
  },
};

const sampleLinks = [
  { label: 'Guide des franchises', domain: 'aide.assurance-exemple.fr', href: '#' },
  { label: 'Grille tarifaire 2026', domain: 'tarifs.assurance-exemple.fr', href: '#' },
];

export const Default = {
  render: () => `
    <rasa-link-list id="ll1" heading="Pages utiles"></rasa-link-list>
    <script>
      (function() {
        var el = document.getElementById('ll1');
        el.links = ${JSON.stringify(sampleLinks)};
      })();
    </script>`,
};

export const NoHeading = {
  render: () => `
    <rasa-link-list id="ll2"></rasa-link-list>
    <script>
      (function() {
        var el = document.getElementById('ll2');
        el.links = [
          { label: 'Déclarer un sinistre en ligne', domain: 'espace-client.assurance.fr', href: '#' },
          { label: 'Contacter un conseiller', domain: 'assurance.fr', href: '#' },
          { label: 'Conditions générales', domain: 'docs.assurance.fr', href: '#' }
        ];
      })();
    </script>`,
};

export const SingleLink = {
  render: () => `
    <rasa-link-list id="ll3" heading="Documentation"></rasa-link-list>
    <script>
      (function() {
        var el = document.getElementById('ll3');
        el.links = [{ label: 'Conditions Générales Habitation 2026', domain: 'docs.assurance.fr', href: '#' }];
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-link-list id="ll4" heading="Pages utiles"></rasa-link-list>
    <script>
      (function() {
        var el = document.getElementById('ll4');
        el.links = [
          { label: 'Guide des franchises', domain: 'aide.assurance-exemple.fr', href: '#' },
          { label: 'Grille tarifaire 2026', domain: 'tarifs.assurance-exemple.fr', href: '#' }
        ];
      })();
    </script>`,
};
