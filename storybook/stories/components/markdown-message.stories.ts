/**
 * rasa-markdown-message — Bloc de réponse en contenu riche (sortie Markdown).
 * Enveloppe le HTML Markdown dans .cap-markdown pour le style bivwak.
 *
 * Props disponibles :
 * - html : Chaîne Markdown brute (ou HTML pré-rendu) envoyée par le bot.
 *          Passer via JS setter el.html = "…" (pas via attribut HTML).
 * - bare : true = variante sans cadre (pas de bordure ni fond de carte)
 *
 * Éléments supportés : h1-h6, strong, em, blockquote imbriqué, ol/ul imbriqués,
 *   hr, code inline, pre/code, liens, images, tableaux (text-align),
 *   mark, sup, sub, del, kbd.
 */
export default {
  title: 'Message Output Components/Rich Markdown Message',
  parameters: {
    docs: {
      story: { height: '200px' },
    },
  },
  argTypes: {
    html: {
      control: { type: 'text' },
      description: 'Contenu Markdown ou HTML (passer via JS setter el.html pour les multilignes)',
      defaultValue: 'Votre **franchise vol** est de **150 €**.',
    },
    bare: {
      control: { type: 'boolean' },
      description: 'true = variante sans cadre (cap-markdown--bare)',
      defaultValue: false,
    },
  },
};

export const Default = {
  render: () => `
    <rasa-markdown-message id="md-default"></rasa-markdown-message>
    <script>
      document.getElementById('md-default').html = "Votre **franchise vol** est de **150 €**. [Voir les conditions générales](#).";
    </script>`,
};

export const BareVariant = {
  render: () => `
    <rasa-markdown-message id="md-bare" bare="true"></rasa-markdown-message>
    <script>
      document.getElementById('md-bare').html = "Votre **franchise vol** est de **150 €**. Variante sans cadre, intégrée directement dans le fil.";
    </script>`,
};

// HTML exact extrait de bivwak-components/index.html (section .cap-markdown, lignes 1044–1198)
// — source de vérité pour le rendu de référence.
const REFERENCE_HTML = `<h1>L'assurance auto</h1>
<h2>Les garanties essentielles</h2>
<h3>La garantie responsabilité civile</h3>
<h4>La garantie dommages tous accidents</h4>
<h5>La garantie bris de glace</h5>
<h6>La garantie assistance 0 km</h6>
<p>Je recommande vraiment de bien comparer les contrats d'assurance.</p>
<p>Voici la première ligne de la police d'assurance.<br>
Et voici la seconde ligne.</p>
<p>J'apprécie particulièrement une <strong>couverture complète</strong>. Une franchise réduite, c'est <em>le rêve de tout assuré</em>. Ce point du contrat est <em><strong>vraiment déterminant</strong></em>.</p>
<blockquote>
  <p>L'assurée a contacté son conseiller pour déclarer un sinistre suite à un dégât des eaux.</p>
  <p>L'expert a demandé de conserver les factures et de prendre des photos des dommages avant toute réparation.</p>
</blockquote>
<blockquote>
  <p>L'assurée a contacté son conseiller pour déclarer un sinistre suite à un dégât des eaux.</p>
  <blockquote>
    <p>L'expert a demandé de conserver les factures et de prendre des photos des dommages avant toute réparation.</p>
  </blockquote>
</blockquote>
<blockquote>
  <h4>Les résultats du trimestre sont excellents !</h4>
  <ul>
    <li>Le portefeuille de contrats a fortement progressé.</li>
    <li>Le taux de sinistralité n'a jamais été aussi bas.</li>
  </ul>
  <p><em>Tout</em> se déroule conformément au <strong>plan stratégique</strong>.</p>
</blockquote>
<ol>
  <li>Souscrire un contrat</li>
  <li>Déclarer un sinistre</li>
  <li>Envoyer les justificatifs
    <ol>
      <li>Photos des dommages</li>
      <li>Facture d'achat</li>
    </ol>
  </li>
  <li>Recevoir l'indemnisation</li>
</ol>
<ul>
  <li>Assurance habitation</li>
  <li>Assurance auto</li>
  <li>Assurance santé
    <ul>
      <li>Complémentaire santé</li>
      <li>Assurance hospitalisation</li>
    </ul>
  </li>
  <li>Assurance vie</li>
</ul>
<hr>
<p>Pour déclarer un sinistre en ligne, connectez-vous à votre espace avec votre identifiant <code>numero-contrat</code>.</p>
<pre><code>Le numéro de sinistre commence toujours par \`SIN-\`.</code></pre>
<p>Pour comparer les offres, consultez <a href="https://www.example.com">Assurance Comparateur</a>.</p>
<p><a href="https://www.open.inno">www.open.inno</a><br>
<a href="mailto:contact@open.inno">contact@open.inno</a></p>
<table>
  <thead>
    <tr>
      <th style="text-align: left">Garantie</th>
      <th style="text-align: center">Franchise</th>
      <th style="text-align: right">Plafond</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: left">Incendie et événements assimilés</td>
      <td style="text-align: center">150 €</td>
      <td style="text-align: right">200 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Dégâts d'eau, y compris recherche de fuite et séchage des sols</td>
      <td style="text-align: center">120 €</td>
      <td style="text-align: right">80 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Vol et vandalisme</td>
      <td style="text-align: center">150 €</td>
      <td style="text-align: right">25 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Bris de glace</td>
      <td style="text-align: center">75 €</td>
      <td style="text-align: right">6 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Responsabilité civile vie privée</td>
      <td style="text-align: center">Néant</td>
      <td style="text-align: right">4 500 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Dommages électriques</td>
      <td style="text-align: center">100 €</td>
      <td style="text-align: right">10 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Catastrophes naturelles</td>
      <td style="text-align: center">380 €</td>
      <td style="text-align: right">Valeur du bien</td>
    </tr>
    <tr>
      <td style="text-align: left">Tempête, grêle, neige</td>
      <td style="text-align: center">150 €</td>
      <td style="text-align: right">150 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Objets de valeur et bijoux</td>
      <td style="text-align: center">150 €</td>
      <td style="text-align: right">8 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Assistance dépannage d'urgence 24 h/24</td>
      <td style="text-align: center">Néant</td>
      <td style="text-align: right">Illimité</td>
    </tr>
    <tr>
      <td style="text-align: left">Relogement temporaire</td>
      <td style="text-align: center">Néant</td>
      <td style="text-align: right">5 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Protection juridique habitation</td>
      <td style="text-align: center">200 €</td>
      <td style="text-align: right">15 000 €</td>
    </tr>
    <tr>
      <td style="text-align: left">Équipements extérieurs et jardin</td>
      <td style="text-align: center">100 €</td>
      <td style="text-align: right">3 000 €</td>
    </tr>
  </tbody>
</table>
<p>Attention, veuillez lire attentivement <mark>les exclusions de garantie</mark>.</p>
<p>Indemnité<sup>*</sup> — barème révisé<sub>2026</sub></p>
<p><del>La franchise est de 300 €.</del> Après négociation, elle est ramenée à 150 €.</p>
<p>Raccourci clavier : <kbd>Ctrl</kbd> + <kbd>S</kbd> pour enregistrer le brouillon.</p>`;

export const FullContent = {
  parameters: {
    docs: {
      story: { height: "2200px" },
    },
  },
  render: () => `
    <rasa-markdown-message id="md-full"></rasa-markdown-message>
    <script>
      (function() {
        var el = document.getElementById('md-full');
        el.html = ${JSON.stringify(REFERENCE_HTML)};
      })();
    </script>`,
};
