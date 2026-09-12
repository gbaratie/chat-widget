/**
 * rasa-file-download-message — Lien de téléchargement de fichier dans le fil de chat.
 * Affiche le nom du fichier avec une icône trombone et un texte accompagnateur optionnel.
 *
 * Props disponibles :
 * - file-url  : URL du fichier à télécharger
 * - file-name : Nom du fichier affiché (ex: "Conditions_Generales_Habitation_2026.pdf")
 * - text      : Message d'accompagnement (optionnel)
 *
 * Référence bivwak : cap-file (badge type + méta nom/taille) dans .cap-card
 * Note : La carte bivwak ajoute un bouton "Aperçu" secondaire — utiliser rasa-offer-card
 * pour le rendu carte complet ou ce composant pour le lien simple dans une bulle.
 *
 * Events :
 * - fileDownloadStarted : émis au clic de téléchargement
 */
export default {
  title: 'Message Output Components/File Download Message',
  parameters: {
    docs: {
      story: { height: '120px' },
    },
  },
  argTypes: {
    fileUrl: {
      control: { type: 'text' },
      description: 'URL du fichier à télécharger',
      defaultValue: 'https://example.com/document.pdf',
    },
    fileName: {
      control: { type: 'text' },
      description: 'Nom du fichier affiché (ex: "document.pdf")',
      defaultValue: 'document.pdf',
    },
    text: {
      control: { type: 'text' },
      description: 'Message d\'accompagnement (optionnel)',
      defaultValue: '',
    },
  },
};

export const Default = {
  render: (args) => `
    <rasa-file-download-message
      file-url="${args.fileUrl}"
      file-name="${args.fileName}"
      text="${args.text}"
    ></rasa-file-download-message>`,
  args: {
    fileUrl: 'https://example.com/document.pdf',
    fileName: 'document.pdf',
    text: 'Voici le document demandé.',
  },
};

export const PDFDocument = {
  render: () => `
    <rasa-file-download-message
      file-url="https://example.com/document.pdf"
      file-name="document.pdf"
      text="Here is the document you requested."
    ></rasa-file-download-message>`,
};

export const WithoutText = {
  render: () => `
    <rasa-file-download-message
      file-url="https://example.com/report.xlsx"
      file-name="annual-report.xlsx"
    ></rasa-file-download-message>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html */
export const FullContent = {
  render: () => `
    <rasa-file-download-message
      file-url="https://example.com/Conditions_Generales_Habitation_2026.pdf"
      file-name="Conditions_Generales_Habitation_2026.pdf"
      text="PDF · 1,8 Mo · 48 pages"
    ></rasa-file-download-message>`,
};
