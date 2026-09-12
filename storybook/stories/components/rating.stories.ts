/**
 * rasa-rating — Composant de notation affiché dans le fil de chat.
 * Affiche une question avec des options de vote (étoiles, emojis ou labels custom).
 *
 * Props disponibles :
 * - text    : Question posée à l'utilisateur (ex: "Was this helpful?")
 * - options : JSON string ou tableau [{ value: string, payload: string }]
 *             Valeurs reconnues pour les icônes : "1"-"5" (étoiles), ou labels custom
 * - message : Message de remerciement affiché après le vote
 *
 * Events :
 * - optionSelected : émis au clic d'une option avec { value, payload }
 */
export default {
  title: 'Message Output Components/Rating',
  parameters: {
    docs: {
      story: { height: '160px' },
    },
  },
  argTypes: {
    text: {
      control: { type: 'text' },
      description: 'Question posée à l\'utilisateur',
      defaultValue: 'How would you rate your experience?',
    },
    options: {
      control: { type: 'text' },
      description: 'JSON array des options [{ value, payload }]',
    },
    message: {
      control: { type: 'text' },
      description: 'Message de remerciement après le vote',
      defaultValue: 'Thank you for your feedback!',
    },
  },
};

const starOptions = JSON.stringify([
  { value: '1', payload: '/rate{"score":1}' },
  { value: '2', payload: '/rate{"score":2}' },
  { value: '3', payload: '/rate{"score":3}' },
  { value: '4', payload: '/rate{"score":4}' },
  { value: '5', payload: '/rate{"score":5}' },
]);

export const Default = {
  render: (args) => `
    <rasa-rating
      text="${args.text}"
      options='${starOptions}'
      message="${args.message}"
    ></rasa-rating>`,
  args: {
    text: 'How would you rate your experience?',
    message: 'Thank you for your feedback!',
  },
};

export const StarRating = {
  render: () => `
    <rasa-rating
      text="How would you rate your experience?"
      options='${starOptions}'
      message="Thank you for your feedback!"
    ></rasa-rating>`,
};

export const CustomThankYouMessage = {
  render: () => `
    <rasa-rating
      text="Was this response helpful?"
      options='${starOptions}'
      message="We appreciate your input — it helps us improve!"
    ></rasa-rating>`,
};

/** Reproduction du bloc d'évaluation de la référence bivwak (like/dislike) */
export const FullContent = {
  render: () => `
    <rasa-rating
      text="Cette réponse vous a-t-elle été utile ?"
      options='${JSON.stringify([
        { value: '1', payload: '/rate{"score":1}' },
        { value: '5', payload: '/rate{"score":5}' },
      ])}'
      message="Merci pour votre retour !"
    ></rasa-rating>`,
};
