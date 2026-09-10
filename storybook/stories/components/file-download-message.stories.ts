/**
 * rasa-file-download-message — lien de téléchargement de fichier dans le fil de chat.
 * Prop `file-url`: URL du fichier
 * Prop `file-name`: nom du fichier affiché
 * Prop `text`: message accompagnant le fichier
 */
export default {
  title: "Message Output Components/File Download Message",
  parameters: {
    docs: {
      story: { height: "120px" },
    },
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
