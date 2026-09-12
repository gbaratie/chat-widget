# rasa-inline-form



<!-- Auto Generated Below -->


## Overview

rasa-inline-form — Formulaire inline affiché dans un message bot.

## Properties

| Property      | Attribute      | Description                                   | Type                    | Default     |
| ------------- | -------------- | --------------------------------------------- | ----------------------- | ----------- |
| `action`      | `action`       | URL de soumission (optionnel)                 | `string`                | `''`        |
| `fields`      | `fields`       | Champs du formulaire (JSON array ou objet JS) | `FormField[] \| string` | `[]`        |
| `heading`     | `heading`      | Titre du formulaire                           | `string`                | `''`        |
| `submitLabel` | `submit-label` | Libellé du bouton de soumission               | `string`                | `'Envoyer'` |


## Events

| Event        | Description                                   | Type                                    |
| ------------ | --------------------------------------------- | --------------------------------------- |
| `formSubmit` | Émis à la soumission avec les valeurs saisies | `CustomEvent<{ [x: string]: string; }>` |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
