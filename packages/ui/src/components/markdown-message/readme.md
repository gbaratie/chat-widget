# rasa-markdown-message



<!-- Auto Generated Below -->


## Properties

| Property | Attribute | Description                                                                                                                                                                         | Type      | Default     |
| -------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- |
| `bare`   | `bare`    | When true, removes the card border and background (inline/bare variant).                                                                                                            | `boolean` | `false`     |
| `html`   | `html`    | Raw Markdown string sent by the bot. Converted to HTML automatically by mdToHtml() before rendering. Pre-rendered HTML blocks (lines starting with a tag) are passed through as-is. | `string`  | `undefined` |


## Dependencies

### Used by

 - [rasa-chatbot-widget](../../rasa-chatbot-widget)

### Graph
```mermaid
graph TD;
  rasa-chatbot-widget --> rasa-markdown-message
  style rasa-markdown-message fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
