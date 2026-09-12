const tableHighLevel = { category: "High-Level Customization" };
const tableAdvanced = { category: "Advanced Customization" };

export const styleTokens = {
  "--color-primary": {
    control: "color",
    description: "Sets the primary color for the widget",
    table: tableHighLevel,
  },
  "--color-secondary": {
    control: "color",
    description: "Sets the secondary color for the widget.",
    table: tableHighLevel,
  },
  "--color-secondary-opposite": {
    control: "color",
    description: "Sets the secondary opposite color for the widget.",
    table: tableHighLevel,
  },
  "--color-danger": {
    control: "color",
    description: "Sets the danger color for the widget.",
    table: tableHighLevel,
  },
  "--font-family": {
    control: "text",
    description: "Sets the font family for the widget.",
    table: tableHighLevel,
  },

  "--launcher-background-color": {
    control: "color",
    description: "Sets the background color of the widget launcher button.",
    table: tableAdvanced,
  },
  "--launcher-color": {
    control: "color",
    description: "Sets the color of the icon or text within the launcher button.",
    table: tableAdvanced,
  },

  "--header-background-color": {
    control: "color",
    description: "Sets the background color of the chat widget header.",
    table: tableAdvanced,
  },
  "--header-color": {
    control: "color",
    description: "Sets the color of the text within the header.",
    table: tableAdvanced,
  },

  "--input-placeholder-color": {
    control: "color",
    description: "Sets the color of the placeholder text in the input field.",
    table: tableAdvanced,
  },
  "--input-placeholder-opacity": {
    control: { type: "range", min: 0, max: 1, step: 0.1 },
    description: "Sets the opacity of the placeholder text in the input field.",
    table: tableAdvanced,
  },
  "--input-background-color": {
    control: "color",
    description: "Sets the background color of the input field.",
    table: tableAdvanced,
  },
  "--input-color": {
    control: "color",
    description: "Sets the color of the text entered in the input field.",
    table: tableAdvanced,
  },
  "--input-send-color": {
    control: "color",
    description: "Sets the color of the send button within the input field.",
    table: tableAdvanced,
  },

  "--messenger-background-color": {
    control: "color",
    description: "Sets the background color of the messenger area.",
    table: tableAdvanced,
  },

  "--message-user-color": {
    control: "color",
    description: "Sets the color of the text in the user's messages.",
    table: tableAdvanced,
  },
  "--message-robot-icon-background-color": {
    control: "color",
    description: "Sets the background color of the robot icon in messages.",
    table: tableAdvanced,
  },
  "--message-robot-icon-color": {
    control: "color",
    description: "Sets the color of the robot icon in messages.",
    table: tableAdvanced,
  },
  "--message-robot-background-color": {
    control: "color",
    description: "Sets the background color of the robot's messages.",
    table: tableAdvanced,
  },
  "--message-robot-color": {
    control: "color",
    description: "Sets the color of the text in the robot's messages.",
    table: tableAdvanced,
  },
  "--message-user-background-color": {
    control: "color",
    description: "Sets the background color of the user's messages.",
    table: tableAdvanced,
  },
  "--message-button-color": {
    control: "color",
    description: "Sets the color of the text in the user's messages.",
    table: tableAdvanced,
  },
  "--message-button-background-color": {
    control: "color",
    description: "Sets the background color of message buttons.",
    table: tableAdvanced,
  },
  "--message-button-border-color": {
    control: "color",
    description: "Sets the border color of message buttons.",
    table: tableAdvanced,
  },
  "--message-selected-button-color": {
    control: "color",
    description: "Sets the color of the text in selected message buttons.",
    table: tableAdvanced,
  },
  "--message-selected-button-background-color": {
    control: "color",
    description: "Sets the background color of selected message buttons.",
    table: tableAdvanced,
  },
  "--message-selected-button-border-color": {
    control: "color",
    description: "Sets the border color of selected message buttons.",
    table: tableAdvanced,
  },

  "--accordion-background-color": {
    control: "color",
    description: "Sets the background color of the accordion component.",
    table: tableAdvanced,
  },

  "--session-divider-color": {
    control: "color",
    description: "Sets the color of the divider between chat sessions.",
    table: tableAdvanced,
  },
  "--session-divider-text-color": {
    control: "color",
    description: "Sets the color of the text on the session divider.",
    table: tableAdvanced,
  },

  "--error-toast-background-color": {
    control: "color",
    description: "Sets the background color of error toast notifications.",
    table: tableAdvanced,
  },
  "--error-toast-color": {
    control: "color",
    description: "Sets the color of the text within error toast notifications.",
    table: tableAdvanced,
  },

  "--timestamp-color": {
    control: "color",
    description: "Sets the color of the text on message timestamp.",
    table: tableAdvanced,
  }
};
