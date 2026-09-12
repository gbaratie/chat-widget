# rasa-deep-link



<!-- Auto Generated Below -->


## Overview

rasa-deep-link — Lien profond vers un outil interne.
Émet une intention (data-cap-intent) — jamais une URL réelle.

## Properties

| Property | Attribute | Description | Type                       | Default |
| -------- | --------- | ----------- | -------------------------- | ------- |
| `links`  | `links`   |             | `DeepLinkItem[] \| string` | `[]`    |


## Events

| Event             | Description | Type                                                   |
| ----------------- | ----------- | ------------------------------------------------------ |
| `deepLinkClicked` |             | `CustomEvent<{ intent: string; item: DeepLinkItem; }>` |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
