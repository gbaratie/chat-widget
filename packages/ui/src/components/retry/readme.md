# rasa-retry



<!-- Auto Generated Below -->


## Overview

rasa-retry — Composant d'erreur avec relance affiché dans un message bot.
Indique ce qui a échoué et propose l'action de relance.

## Properties

| Property        | Attribute        | Description | Type                                  | Default                     |
| --------------- | ---------------- | ----------- | ------------------------------------- | --------------------------- |
| `attempts`      | `attempts`       |             | `number`                              | `1`                         |
| `errorDetail`   | `error-detail`   |             | `string`                              | `''`                        |
| `escalateLabel` | `escalate-label` |             | `string`                              | `'Contacter un conseiller'` |
| `hint`          | `hint`           |             | `string`                              | `''`                        |
| `maxAttempts`   | `max-attempts`   |             | `number`                              | `3`                         |
| `message`       | `message`        |             | `string`                              | `''`                        |
| `retryLabel`    | `retry-label`    |             | `string`                              | `'Réessayer'`               |
| `state`         | `state`          |             | `"exhausted" \| "idle" \| "retrying"` | `'idle'`                    |


## Events

| Event             | Description | Type                |
| ----------------- | ----------- | ------------------- |
| `escalateClicked` |             | `CustomEvent<void>` |
| `retryClicked`    |             | `CustomEvent<void>` |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
