/**
 * rasa-steps — Liste ordonnée d'étapes d'un parcours affichée dans un message bot.
 *
 * Props disponibles :
 * - steps : Tableau JSON des étapes
 *           Format : [{ label: string, note?: string, now?: string, status: 'done'|'current'|'todo' }]
 *           Passer via JS setter (pas attribut HTML) car c'est un tableau.
 *
 * Statuts :
 *   done    : étape validée (icône coche verte)
 *   current : étape en cours (pastille primaire, aria-current="step")
 *   todo    : étape à venir (numéro gris)
 */
export default {
  title: 'Bivwak Components/Steps',
  argTypes: {
    steps: {
      control: { type: 'object' },
      description: 'Étapes du parcours [{ label, note?, now?, status }]',
    },
  },
};

const sampleSteps = [
  { label: 'Déclaration enregistrée', note: '28 août, 09:14', status: 'done' },
  { label: 'Expertise en cours', now: 'Étape en cours', note: 'Un expert vous contactera sous 48 h.', status: 'current' },
  { label: 'Versement', status: 'todo' },
];

export const Default = {
  render: () => `
    <rasa-steps id="st1"></rasa-steps>
    <script>
      (function() {
        var el = document.getElementById('st1');
        el.steps = ${JSON.stringify(sampleSteps)};
      })();
    </script>`,
};

export const AllDone = {
  render: () => `
    <rasa-steps id="st2"></rasa-steps>
    <script>
      (function() {
        var el = document.getElementById('st2');
        el.steps = [
          { label: 'Déclaration enregistrée', note: '28 août, 09:14', status: 'done' },
          { label: 'Expertise terminée', note: '2 sept., 14:00', status: 'done' },
          { label: 'Versement effectué', note: '5 sept., 10:30', status: 'done' }
        ];
      })();
    </script>`,
};

export const FirstStep = {
  render: () => `
    <rasa-steps id="st3"></rasa-steps>
    <script>
      (function() {
        var el = document.getElementById('st3');
        el.steps = [
          { label: 'Déclaration enregistrée', now: 'Étape en cours', status: 'current' },
          { label: 'Expertise', status: 'todo' },
          { label: 'Indemnisation', status: 'todo' }
        ];
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-steps id="st4"></rasa-steps>
    <script>
      (function() {
        var el = document.getElementById('st4');
        el.steps = [
          { label: 'Déclaration enregistrée', note: '28 août, 09:14', status: 'done' },
          { label: 'Expertise en cours', now: 'Étape en cours', note: 'Un expert vous contactera sous 48 h.', status: 'current' },
          { label: 'Versement', status: 'todo' }
        ];
      })();
    </script>`,
};
