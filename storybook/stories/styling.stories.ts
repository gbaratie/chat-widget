export default {
  title: "Widget/Custom Theme",
  component: "rasa-chatbot-widget",
  parameters: {
    docs: {
      description: {
        component: `
Le widget expose un système de thème basé sur des **CSS custom properties** (variables CSS).
En surchargeant seulement quelques variables dans votre propre feuille de style, vous pouvez adapter l'ensemble de l'apparence du widget à votre charte graphique, sans modifier son code source.

### Variables disponibles

| Variable | Rôle | Valeur par défaut |
|---|---|---|
| \`--color-primary\` | Couleur principale : launcher, header, bulles utilisateur, boutons sélectionnés… | \`#003964\` |
| \`--color-secondary\` | Couleur secondaire : fond du chat, texte sur fond primaire… | \`#ffffff\` |
| \`--font-family\` | Police de caractères globale du widget | \`'Lato', sans-serif\` |

### Comment l'utiliser

Injectez un bloc \`<style>\` directement dans le slot du composant \`<rasa-chatbot-widget>\` :

\`\`\`html
<rasa-chatbot-widget server-url="https://my-bot.example.com" rest-enabled="true">
  <style>
    :root {
      --color-primary: #FF0080;
      --color-secondary: #FFFF80;
      --font-family: 'Brush Script MT', cursive;
    }
  </style>
</rasa-chatbot-widget>
\`\`\`

Le **Playground** ci-dessous illustre le rendu avec ces valeurs d'exemple.
        `,
      },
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
