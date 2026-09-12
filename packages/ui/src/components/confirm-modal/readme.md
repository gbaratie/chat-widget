# rasa-confirm-modal



<!-- Auto Generated Below -->


## Overview

rasa-confirm-modal — Modal de confirmation (action avant irréversible).

## Properties

| Property           | Attribute           | Description | Type                    | Default       |
| ------------------ | ------------------- | ----------- | ----------------------- | ------------- |
| `cancelLabel`      | `cancel-label`      |             | `string`                | `'Annuler'`   |
| `confirmLabel`     | `confirm-label`     |             | `string`                | `'Confirmer'` |
| `fieldLabel`       | `field-label`       |             | `string`                | `''`          |
| `fieldPlaceholder` | `field-placeholder` |             | `string`                | `''`          |
| `heading`          | `heading`           |             | `string`                | `''`          |
| `text`             | `text`              |             | `string`                | `''`          |
| `variant`          | `variant`           |             | `"danger" \| "default"` | `'default'`   |


## Events

| Event       | Description | Type                                    |
| ----------- | ----------- | --------------------------------------- |
| `cancelled` |             | `CustomEvent<void>`                     |
| `confirmed` |             | `CustomEvent<{ fieldValue?: string; }>` |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
