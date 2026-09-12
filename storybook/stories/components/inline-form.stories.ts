/**
 * rasa-inline-form — Formulaire inline affiché dans un message bot.
 * Champs dynamiques définis par JSON, soumission via event ou action URL.
 *
 * Props disponibles :
 * - heading      : Titre du formulaire
 * - fields       : JSON array de champs
 *                  Format : [{ name, label, type?, placeholder?, hint?, required?, inputmode? }]
 *                  Types supportés : text, email, tel, date, number…
 * - submitLabel  : Libellé du bouton de soumission
 * - action       : URL de soumission (optionnel — si vide, l'event formSubmit est émis)
 *
 * Events :
 * - formSubmit   : { [fieldName]: value } — émis à la soumission si action est vide
 */
export default {
  title: 'Bivwak Components/Inline Form',
  argTypes: {
    heading: {
      control: { type: 'text' },
      description: 'Titre du formulaire',
      defaultValue: 'Vérification du contrat',
    },
    submitLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton de soumission',
      defaultValue: 'Vérifier',
    },
    action: {
      control: { type: 'text' },
      description: 'URL de soumission (vide = émission event formSubmit)',
      defaultValue: '',
    },
    fields: {
      control: { type: 'object' },
      description: 'Champs du formulaire [{ name, label, type?, placeholder?, hint?, required?, inputmode? }]',
    },
  },
};

const contractFields = [
  { name: 'contract', label: 'Numéro de contrat', type: 'text', placeholder: 'H-2026-000000', required: true },
  { name: 'birth', label: "Date de naissance de l'assuré principal", type: 'text', inputmode: 'numeric', placeholder: 'JJ/MM/AAAA', hint: 'Format attendu : 04/07/1978', required: true },
];

export const Default = {
  render: () => `
    <rasa-inline-form id="if1" heading="Vérification du contrat" submit-label="Vérifier"></rasa-inline-form>
    <script>
      (function() {
        var el = document.getElementById('if1');
        el.fields = ${JSON.stringify(contractFields)};
      })();
    </script>`,
};

export const ContactForm = {
  render: () => `
    <rasa-inline-form id="if2" heading="Rappel téléphonique" submit-label="Demander un rappel"></rasa-inline-form>
    <script>
      (function() {
        var el = document.getElementById('if2');
        el.fields = [
          { name: 'name', label: 'Votre nom', type: 'text', placeholder: 'Marie Dupont', required: true },
          { name: 'phone', label: 'Numéro de téléphone', type: 'tel', inputmode: 'tel', placeholder: '06 XX XX XX XX', hint: 'Nous vous rappellerons sous 48 h', required: true }
        ];
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-inline-form id="if3" heading="Vérification du contrat" submit-label="Vérifier"></rasa-inline-form>
    <script>
      (function() {
        var el = document.getElementById('if3');
        el.fields = [
          { name: 'contract', label: 'Numéro de contrat', type: 'text', placeholder: 'H-2026-000000', required: true },
          { name: 'birth', label: "Date de naissance de l'assuré principal", type: 'text', inputmode: 'numeric', placeholder: 'JJ/MM/AAAA', hint: 'Format attendu : 04/07/1978', required: true }
        ];
      })();
    </script>`,
};
