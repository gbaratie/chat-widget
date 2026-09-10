/**
 * rasa-carousel — carrousel d'images avec liens optionnels.
 * Prop `elements`: tableau CarouselElement[] — doit être passé comme propriété JS (objet, pas attribut HTML).
 *   CarouselElement: { text?: string, imageUrl?: string, link?: string }
 */
export default {
  title: "Message Output Components/Carousel",
  parameters: {
    docs: {
      story: { height: "280px" },
    },
  },
};

const carouselItems = [
  {
    text: "Basic Plan",
    imageUrl: "https://placehold.co/300x112/003964/ffffff?text=Basic+Plan",
    link: "https://example.com/basic",
  },
  {
    text: "Standard Plan",
    imageUrl: "https://placehold.co/300x112/0d7d50/ffffff?text=Standard+Plan",
    link: "https://example.com/standard",
  },
  {
    text: "Premium Plan",
    imageUrl: "https://placehold.co/300x112/7a2e5b/ffffff?text=Premium+Plan",
    link: "https://example.com/premium",
  },
];

const carouselItemsNoLink = [
  {
    text: "Option A",
    imageUrl: "https://placehold.co/300x112/003964/ffffff?text=Option+A",
  },
  {
    text: "Option B",
    imageUrl: "https://placehold.co/300x112/0d7d50/ffffff?text=Option+B",
  },
];

export const WithLinks = {
  render: () => `
    <rasa-carousel id="carousel-links"></rasa-carousel>
    <script>
      (function() {
        var el = document.getElementById('carousel-links');
        el.elements = ${JSON.stringify(carouselItems)};
      })();
    </script>`,
};

export const WithoutLinks = {
  render: () => `
    <rasa-carousel id="carousel-no-links"></rasa-carousel>
    <script>
      (function() {
        var el = document.getElementById('carousel-no-links');
        el.elements = ${JSON.stringify(carouselItemsNoLink)};
      })();
    </script>`,
};
