/**
 * rasa-image-message — image avec légende optionnelle dans le fil de chat.
 * Prop `image-src`: URL de l'image
 * Prop `text`: légende optionnelle sous l'image
 * Prop `image-alt`: texte alternatif pour l'accessibilité
 */
export default {
  title: "Message Output Components/Image Message",
  parameters: {
    docs: {
      story: { height: "300px" },
    },
  },
};

export const WithCaption = {
  render: () => `
    <rasa-image-message
      image-src="https://placehold.co/400x200/003964/ffffff?text=Bot+Image"
      image-alt="A placeholder image"
      text="Here is an image sent by the bot."
    ></rasa-image-message>`,
};

export const WithoutCaption = {
  render: () => `
    <rasa-image-message
      image-src="https://placehold.co/400x200/003964/ffffff?text=Bot+Image"
      image-alt="A placeholder image"
    ></rasa-image-message>`,
};

export const BrokenImage = {
  render: () => `
    <rasa-image-message
      image-src="https://this-url-does-not-exist.example/image.png"
      image-alt="Broken image fallback"
      text="This image failed to load — fallback icon should appear."
    ></rasa-image-message>`,
};
