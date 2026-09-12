/**
 * rasa-compare-table — Tableau comparatif d'offres (oui/non/valeur par critère).
 *
 * Props disponibles :
 * - offers   : JSON array des offres [{ name, price, advised? }]
 * - criteria : JSON array des critères [{ label, values: (boolean|string)[] }]
 *              true = ✓ Oui, false = ✗ Non, string = valeur texte
 *              Passer via JS setter.
 */
export default {
  title: 'Bivwak Components/Compare Table',
  argTypes: {
    offers: {
      control: { type: 'object' },
      description: 'Offres comparées [{ name, price, advised? }]',
    },
    criteria: {
      control: { type: 'object' },
      description: 'Critères [{ label, values: (boolean|string)[] }]',
    },
  },
};

const sampleOffers = [
  { name: 'Essentiel', price: '14,90 €' },
  { name: 'Confort', price: '24,90 €', advised: true },
  { name: 'Sérénité', price: '36,50 €' },
];

const sampleCriteria = [
  { label: 'Dégât des eaux', values: [true, true, true] },
  { label: 'Vol et vandalisme', values: [false, true, true] },
  { label: 'Objets de valeur', values: [false, false, true] },
  { label: 'Franchise', values: ['150 €', '120 €', '100 €'] },
];

export const Default = {
  render: () => `
    <rasa-compare-table id="cmp1"></rasa-compare-table>
    <script>
      (function() {
        var el = document.getElementById('cmp1');
        el.offers = ${JSON.stringify(sampleOffers)};
        el.criteria = ${JSON.stringify(sampleCriteria)};
      })();
    </script>`,
};

export const TwoOffers = {
  render: () => `
    <rasa-compare-table id="cmp2"></rasa-compare-table>
    <script>
      (function() {
        var el = document.getElementById('cmp2');
        el.offers = [
          { name: 'Essentiel', price: '14,90 €' },
          { name: 'Confort', price: '24,90 €', advised: true }
        ];
        el.criteria = [
          { label: 'Incendie', values: [true, true] },
          { label: 'Vol', values: [false, true] },
          { label: 'Assistance 24h/24', values: [false, true] }
        ];
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-compare-table id="cmp3"></rasa-compare-table>
    <script>
      (function() {
        var el = document.getElementById('cmp3');
        el.offers = [
          { name: 'Essentiel', price: '14,90 €' },
          { name: 'Confort', price: '24,90 €', advised: true },
          { name: 'Sérénité', price: '36,50 €' }
        ];
        el.criteria = [
          { label: 'Dégât des eaux', values: [true, true, true] },
          { label: 'Vol et vandalisme', values: [false, true, true] },
          { label: 'Objets de valeur', values: [false, false, true] },
          { label: 'Franchise', values: ['150 €', '120 €', '100 €'] }
        ];
      })();
    </script>`,
};
