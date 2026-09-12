# rasa-claim-card



<!-- Auto Generated Below -->


## Overview

rasa-claim-card — Carte de suivi de sinistre avec badge de statut.
Intègre un rasa-steps optionnel pour le suivi détaillé.

## Properties

| Property      | Attribute      | Description                                            | Type                                                                     | Default      |
| ------------- | -------------- | ------------------------------------------------------ | ------------------------------------------------------------------------ | ------------ |
| `claimRef`    | `claim-ref`    | Référence du dossier (ex: "Sinistre n° S-2026-000312") | `string`                                                                 | `''`         |
| `claimTitle`  | `claim-title`  | Titre du sinistre                                      | `string`                                                                 | `''`         |
| `ctaLabel`    | `cta-label`    | Libellé du bouton d'action                             | `string`                                                                 | `''`         |
| `ctaUrl`      | `cta-url`      | URL du bouton d'action                                 | `string`                                                                 | `''`         |
| `meta`        | `meta`         | Métadonnées (JSON array de strings)                    | `string \| string[]`                                                     | `[]`         |
| `status`      | `status`       | Statut du badge                                        | `"error" \| "info" \| "neutral" \| "progress" \| "success" \| "warning"` | `'progress'` |
| `statusLabel` | `status-label` | Libellé textuel du badge de statut                     | `string`                                                                 | `''`         |
| `steps`       | `steps`        | Étapes de suivi (JSON array StepItem[])                | `StepItem[] \| string`                                                   | `[]`         |


## Dependencies

### Depends on

- [rasa-steps](../steps)

### Graph
```mermaid
graph TD;
  rasa-claim-card --> rasa-steps
  style rasa-claim-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
