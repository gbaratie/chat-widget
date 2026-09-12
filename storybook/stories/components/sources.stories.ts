/**
 * rasa-sources — Sources de la réponse, repliables via <details> natif.
 *
 * Props disponibles :
 * - sources : JSON array des sources [{ label, domain?, href }]
 *             Passer via JS setter.
 * - compact : true = variante icône compacte 28×28 px (pour barre d'actions)
 */
export default {
  title: 'Bivwak Components/Sources',
  argTypes: {
    compact: {
      control: { type: 'boolean' },
      description: 'true = variante compacte (icône seule, pour barre d\'actions)',
      defaultValue: false,
    },
    sources: {
      control: { type: 'object' },
      description: 'Sources [{ label, domain?, href }]',
    },
  },
};

const sampleSources = [
  { label: 'Conditions générales — Habitation Confort', domain: 'contrats.assurance-exemple.fr', href: '#' },
  { label: 'Barème des franchises 2026', domain: 'contrats.assurance-exemple.fr', href: '#' },
  { label: 'FAQ — Dégât des eaux', domain: 'aide.assurance-exemple.fr', href: '#' },
];

export const Default = {
  render: () => `
    <rasa-sources id="src1"></rasa-sources>
    <script>
      (function() {
        var el = document.getElementById('src1');
        el.sources = ${JSON.stringify(sampleSources)};
      })();
    </script>`,
};

export const Compact = {
  render: () => `
    <rasa-sources id="src2" compact="true"></rasa-sources>
    <script>
      (function() {
        var el = document.getElementById('src2');
        el.sources = ${JSON.stringify(sampleSources)};
      })();
    </script>`,
};

export const SingleSource = {
  render: () => `
    <rasa-sources id="src3"></rasa-sources>
    <script>
      (function() {
        var el = document.getElementById('src3');
        el.sources = [{ label: 'Conditions générales — Habitation Confort', domain: 'contrats.assurance-exemple.fr', href: '#' }];
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-sources id="src4"></rasa-sources>
    <script>
      (function() {
        var el = document.getElementById('src4');
        el.sources = [
          { label: 'Conditions générales — Habitation Confort', domain: 'contrats.assurance-exemple.fr', href: '#' },
          { label: 'Barème des franchises 2026', domain: 'contrats.assurance-exemple.fr', href: '#' }
        ];
      })();
    </script>`,
};
