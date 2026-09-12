/**
 * rasa-offer-card — Carte offre / tarif affichée dans un message bot.
 *
 * Props disponibles :
 * - eyebrow         : Libellé catégorie en haut de carte (ex: "Offre habitation")
 * - title           : Titre principal de l'offre
 * - priceAmount     : Montant du prix (ex: "24,90 €")
 * - pricePeriod     : Période tarifaire (ex: "/mois")
 * - text            : Description textuelle de l'offre
 * - badge           : Étiquette de statut (ex: "Éligible immédiatement")
 * - ctaLabel        : Libellé du bouton principal
 * - ctaUrl          : URL du bouton principal (optionnel)
 * - secondaryCtaLabel : Libellé du bouton secondaire (optionnel)
 * - secondaryCtaUrl   : URL du bouton secondaire (optionnel)
 */
export default {
  title: 'Bivwak Components/Offer Card',
  argTypes: {
    eyebrow: {
      control: { type: 'text' },
      description: 'Libellé catégorie affiché en haut de la carte (ex: "Offre habitation")',
      defaultValue: 'Offre habitation',
    },
    title: {
      control: { type: 'text' },
      description: 'Titre principal de la carte offre',
      defaultValue: 'Formule Habitation Confort',
    },
    priceAmount: {
      control: { type: 'text' },
      description: 'Montant du prix (ex: "24,90 €")',
      defaultValue: '24,90 €',
    },
    pricePeriod: {
      control: { type: 'text' },
      description: 'Période tarifaire (ex: "/mois")',
      defaultValue: '/mois',
    },
    text: {
      control: { type: 'text' },
      description: 'Texte descriptif de l\'offre',
      defaultValue: 'Incendie, dégât d\'eau, vol et bris de glace. Assistance dépannage 24 h/24, sans frais de dossier.',
    },
    badge: {
      control: { type: 'text' },
      description: 'Étiquette de statut (vide pour masquer)',
      defaultValue: 'Éligible immédiatement',
    },
    ctaLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton d\'action principal',
      defaultValue: 'Voir le détail',
    },
    ctaUrl: {
      control: { type: 'text' },
      description: 'URL cible du bouton principal (vide = pas de lien)',
      defaultValue: '',
    },
    secondaryCtaLabel: {
      control: { type: 'text' },
      description: 'Libellé du bouton secondaire (vide pour masquer)',
      defaultValue: '',
    },
    secondaryCtaUrl: {
      control: { type: 'text' },
      description: 'URL cible du bouton secondaire',
      defaultValue: '',
    },
  },
};

export const Default = {
  render: (args) => `
    <rasa-offer-card
      eyebrow="${args.eyebrow}"
      heading="${args.title}"
      price-amount="${args.priceAmount}"
      price-period="${args.pricePeriod}"
      text="${args.text}"
      badge="${args.badge}"
      cta-label="${args.ctaLabel}"
      cta-url="${args.ctaUrl}"
      secondary-cta-label="${args.secondaryCtaLabel}"
      secondary-cta-url="${args.secondaryCtaUrl}"
    ></rasa-offer-card>`,
  args: {
    eyebrow: 'Offre habitation',
    title: 'Formule Habitation Confort',
    priceAmount: '24,90 €',
    pricePeriod: '/mois',
    text: "Incendie, dégât d'eau, vol et bris de glace. Assistance dépannage 24 h/24, sans frais de dossier.",
    badge: 'Éligible immédiatement',
    ctaLabel: 'Voir le détail',
    ctaUrl: '',
    secondaryCtaLabel: '',
    secondaryCtaUrl: '',
  },
};

export const WithTwoButtons = {
  render: () => `
    <rasa-offer-card
      eyebrow="Offre habitation"
      heading="Formule Habitation Sérénité"
      price-amount="36,50 €"
      price-period="/mois"
      text="Tout Confort, plus les objets de valeur et le relogement."
      cta-label="Souscrire"
      secondary-cta-label="Comparer"
    ></rasa-offer-card>`,
};

export const PriceOnly = {
  render: () => `
    <rasa-offer-card
      heading="Formule Habitation Essentiel"
      price-amount="14,90 €"
      price-period="/mois"
      cta-label="Voir le détail"
    ></rasa-offer-card>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-offer-card
      eyebrow="Offre habitation"
      heading="Formule Habitation Confort"
      price-amount="24,90 €"
      price-period="/mois"
      text="Incendie, dégât d'eau, vol et bris de glace. Assistance dépannage 24 h/24, sans frais de dossier."
      badge="Éligible immédiatement"
      cta-label="Voir le détail"
    ></rasa-offer-card>`,
};
