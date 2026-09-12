# rasa-steps



<!-- Auto Generated Below -->


## Overview

rasa-steps — Liste ordonnée d'étapes d'un parcours affichée dans un message bot.

## Properties

| Property | Attribute | Description                                 | Type                   | Default |
| -------- | --------- | ------------------------------------------- | ---------------------- | ------- |
| `steps`  | `steps`   | Étapes du parcours (JSON array ou objet JS) | `StepItem[] \| string` | `[]`    |


## Dependencies

### Used by

 - [rasa-claim-card](../claim-card)

### Graph
```mermaid
graph TD;
  rasa-claim-card --> rasa-steps
  style rasa-steps fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
