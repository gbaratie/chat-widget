/**
 * rasa-coverage-table — Tableau de garanties affiché dans un message bot.
 *
 * Props disponibles :
 * - title : Titre du tableau (ex: "Tableau de garanties")
 * - rows  : Tableau JSON des garanties
 *           Format : [{ name: string, ceiling: string, deductible: string }]
 *           Passer via JS setter (pas attribut HTML) car c'est un tableau.
 */
export default {
  title: 'Bivwak Components/Coverage Table',
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Titre affiché en haut du tableau',
      defaultValue: 'Tableau de garanties',
    },
    rows: {
      control: { type: 'object' },
      description: 'Tableau des garanties [{ name, ceiling, deductible }]',
    },
  },
};

const sampleRows = [
  { name: 'Incendie et événements assimilés', ceiling: '200 000 €', deductible: '150 €' },
  { name: "Dégâts d'eau, y compris recherche de fuite et séchage des sols", ceiling: '80 000 €', deductible: '120 €' },
  { name: 'Vol et vandalisme', ceiling: '25 000 €', deductible: '150 €' },
  { name: 'Responsabilité civile vie privée', ceiling: '4 500 000 €', deductible: 'Néant' },
  { name: "Assistance dépannage d'urgence 24 h/24", ceiling: 'Illimité', deductible: 'Néant' },
];

export const Default = {
  render: () => `
    <rasa-coverage-table id="ct1" heading="Tableau de garanties"></rasa-coverage-table>
    <script>
      (function() {
        var el = document.getElementById('ct1');
        el.rows = ${JSON.stringify(sampleRows)};
      })();
    </script>`,
};

export const ShortTable = {
  render: () => `
    <rasa-coverage-table id="ct2" heading="Garanties essentielles"></rasa-coverage-table>
    <script>
      (function() {
        var el = document.getElementById('ct2');
        el.rows = ${JSON.stringify(sampleRows.slice(0, 3))};
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-coverage-table id="ct3" heading="Tableau de garanties"></rasa-coverage-table>
    <script>
      (function() {
        var el = document.getElementById('ct3');
        el.rows = [
          { name: 'Incendie et événements assimilés', ceiling: '200 000 €', deductible: '150 €' },
          { name: "Dégâts d'eau, y compris recherche de fuite et séchage des sols", ceiling: '80 000 €', deductible: '120 €' },
          { name: 'Vol et vandalisme', ceiling: '25 000 €', deductible: '150 €' },
          { name: 'Responsabilité civile vie privée', ceiling: '4 500 000 €', deductible: 'Néant' },
          { name: "Assistance dépannage d'urgence 24 h/24", ceiling: 'Illimité', deductible: 'Néant' }
        ];
      })();
    </script>`,
};
