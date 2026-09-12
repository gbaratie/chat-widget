/**
 * rasa-carousel — Carrousel d'éléments (images avec liens ou texte).
 *
 * Props disponibles :
 * - elements : Tableau JS CarouselElement[]
 *              Format : [{ text?: string, imageUrl?: string, link?: string }]
 *              Passer via JS setter (pas attribut HTML) car c'est un tableau.
 *
 * Notes :
 *   - Si `imageUrl` est absent, l'élément affiche uniquement le texte.
 *   - Si `link` est présent, l'élément entier est cliquable.
 *   - La navigation clavier se fait via les boutons prev/next.
 *
 * Events :
 *   - linkClicked : émis quand l'utilisateur clique sur un lien d'élément
 */
export default {
  title: 'Message Output Components/Carousel',
  parameters: {
    docs: {
      story: { height: '280px' },
    },
  },
  argTypes: {
    elements: {
      control: { type: 'object' },
      description: 'Tableau des éléments [{ text?, imageUrl?, link? }]',
    },
  },
};

const carouselItems = [
  {
    text: 'Basic Plan',
    imageUrl: 'https://placehold.co/300x112/003964/ffffff?text=Basic+Plan',
    link: 'https://example.com/basic',
  },
  {
    text: 'Standard Plan',
    imageUrl: 'https://placehold.co/300x112/0d7d50/ffffff?text=Standard+Plan',
    link: 'https://example.com/standard',
  },
  {
    text: 'Premium Plan',
    imageUrl: 'https://placehold.co/300x112/7a2e5b/ffffff?text=Premium+Plan',
    link: 'https://example.com/premium',
  },
];

const carouselItemsNoLink = [
  {
    text: 'Option A',
    imageUrl: 'https://placehold.co/300x112/003964/ffffff?text=Option+A',
  },
  {
    text: 'Option B',
    imageUrl: 'https://placehold.co/300x112/0d7d50/ffffff?text=Option+B',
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

/**
 * FullContent — Reproduction du bloc carrousel de référence bivwak index.html.
 * Formules textuelles sans image, 3 éléments, navigation prev/next.
 */
export const FullContent = {
  render: () => `
    <rasa-carousel id="carousel-full"></rasa-carousel>
    <script>
      (function() {
        var el = document.getElementById('carousel-full');
        el.elements = [
          { text: 'Habitation Essentiel — Incendie, dégât des eaux, responsabilité civile.' },
          { text: 'Habitation Confort — Ajoute le vol, le bris de glace et l\'assistance 24 h/24.' },
          { text: 'Habitation Sérénité — Tout Confort, plus les objets de valeur et le relogement.' }
        ];
      })();
    </script>`,
};
