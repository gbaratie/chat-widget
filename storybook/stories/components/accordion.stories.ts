/**
 * rasa-accordion — section repliable affichée dans un message bot.
 * Prop `label`: titre de l'accordéon (en-tête cliquable)
 * Slot (enfant): contenu affiché à l'ouverture — typiquement un <rasa-text>
 */
export default {
  title: "Message Output Components/Accordion",
  parameters: {
    docs: {
      story: { height: "160px" },
    },
  },
};

export const Default = {
  render: () => `
    <rasa-accordion label="What is covered by my plan?">
      <rasa-text value="Your plan covers hospitalisation, outpatient consultations, and emergency care up to €50,000 per year."></rasa-text>
    </rasa-accordion>`,
};

export const MultipleAccordions = {
  render: () => `
    <div>
      <rasa-accordion label="Coverage details">
        <rasa-text value="Your plan covers hospitalisation, outpatient consultations, and emergency care up to €50,000 per year."></rasa-text>
      </rasa-accordion>
      <rasa-accordion label="Exclusions">
        <rasa-text value="Pre-existing conditions and cosmetic surgery are not covered."></rasa-text>
      </rasa-accordion>
      <rasa-accordion label="How to file a claim?">
        <rasa-text value="You can file a claim online through the customer portal or by calling our support line."></rasa-text>
      </rasa-accordion>
    </div>`,
};
