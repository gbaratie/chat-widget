# rasa-text-message-v2



<!-- Auto Generated Below -->


## Properties

| Property    | Attribute    | Description             | Type              | Default     |
| ----------- | ------------ | ----------------------- | ----------------- | ----------- |
| `isHistory` | `is-history` | Is message from history | `boolean`         | `false`     |
| `sender`    | `sender`     | Who sent the message    | `"bot" \| "user"` | `undefined` |
| `value`     | `value`      | Message value           | `string`          | `undefined` |


## Dependencies

### Used by

 - [rasa-chatbot-widget](../../rasa-chatbot-widget)

### Depends on

- [rasa-text](../text)

### Graph
```mermaid
graph TD;
  rasa-text-message-v2 --> rasa-text
  rasa-chatbot-widget --> rasa-text-message-v2
  style rasa-text-message-v2 fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
