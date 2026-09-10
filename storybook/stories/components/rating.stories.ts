/**
 * rasa-rating — composant de notation affiché dans le fil (emoji / étoiles / etc.).
 * Prop `text`: question posée à l'utilisateur
 * Prop `options`: JSON string ou tableau [{ value, payload }]
 *   Les icônes sont déterminées par `value` — valeurs reconnues : "1" à "5" (étoiles), ou emojis/labels custom.
 * Prop `message`: message de remerciement affiché après le vote
 */
export default {
  title: "Message Output Components/Rating",
  parameters: {
    docs: {
      story: { height: "160px" },
    },
  },
};

const starOptions = JSON.stringify([
  { value: "1", payload: "/rate{\"score\":1}" },
  { value: "2", payload: "/rate{\"score\":2}" },
  { value: "3", payload: "/rate{\"score\":3}" },
  { value: "4", payload: "/rate{\"score\":4}" },
  { value: "5", payload: "/rate{\"score\":5}" },
]);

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
