export default {
  title: "Widget/Custom Theme",
  component: "rasa-chatbot-widget",
  parameters: {
    docs: {
      story: {
        height: "900px",
      },
    },
  },
  render: () => `
    <rasa-chatbot-widget server-url="http://localhost:5005" rest-enabled="true">
      <style>
        :root {
          --color-primary: #FF0080;
          --color-secondary: #FFFF80;
          --font-family: 'Brush Script MT', cursive;
        }
      </style>
    </rasa-chatbot-widget>`,
};

export const Playground = {};
