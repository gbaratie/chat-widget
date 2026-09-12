/**
 * rasa-chart — Graphiques CSS/SVG pur (donut, barres, courbe de tendance).
 * Aucune bibliothèque externe. Accessible via aria-label.
 *
 * Props disponibles :
 * - type       : donut | bars | sparkline
 * - heading    : Titre du graphique
 * - subtitle   : Sous-titre (sparkline uniquement)
 * - ariaLabel  : Description accessible complète
 *
 * Pour donut :
 *   - segments   : [{ label, value (%), color? }] (JS setter)
 *   - donutValue : Valeur centrale (ex: "128")
 *   - donutLabel : Libellé central (ex: "dossiers")
 *
 * Pour bars :
 *   - bars : [{ label, value, maxValue?, highlighted? }] (JS setter)
 *
 * Pour sparkline :
 *   - points     : [{ label, value }] (JS setter)
 *   - startLabel : Libellé gauche (ex: "Mars · 12 j")
 *   - endLabel   : Libellé droit (ex: "Août · 6 j")
 */
export default {
  title: 'Bivwak Components/Chart',
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['donut', 'bars', 'sparkline'],
      description: 'Type de graphique',
      defaultValue: 'bars',
    },
    heading: {
      control: { type: 'text' },
      description: 'Titre du graphique',
      defaultValue: 'Dossiers ouverts par mois',
    },
  },
};

export const Donut = {
  render: () => `
    <rasa-chart id="ch1"
      type="donut"
      heading="Sinistres par nature, 2026"
      donut-value="128"
      donut-label="dossiers"
      aria-label="Dégât des eaux 42 %, vol 26 %, bris de glace 18 %, autres 14 %"
    ></rasa-chart>
    <script>
      (function() {
        var el = document.getElementById('ch1');
        el.segments = [
          { label: 'Dégât des eaux', value: 42 },
          { label: 'Vol', value: 26 },
          { label: 'Bris de glace', value: 18 },
          { label: 'Autres', value: 14 }
        ];
      })();
    </script>`,
};

export const Bars = {
  render: () => `
    <rasa-chart id="ch2"
      type="bars"
      heading="Dossiers ouverts par mois"
      aria-label="Mars 14, avril 19, mai 22, août 28"
    ></rasa-chart>
    <script>
      (function() {
        var el = document.getElementById('ch2');
        el.bars = [
          { label: 'Mars', value: 14 },
          { label: 'Avr.', value: 19 },
          { label: 'Mai', value: 22 },
          { label: 'Août', value: 28, highlighted: true }
        ];
      })();
    </script>`,
};

export const Sparkline = {
  render: () => `
    <rasa-chart id="ch3"
      type="sparkline"
      heading="Délai moyen de traitement"
      subtitle="En jours, six derniers mois"
      start-label="Mars · 12 j"
      end-label="Août · 6 j"
      aria-label="Délai moyen : 12, 11, 9, 10, 7, 6 jours, tendance en baisse"
    ></rasa-chart>
    <script>
      (function() {
        var el = document.getElementById('ch3');
        el.points = [
          { label: 'Mars', value: 12 },
          { label: 'Avr.', value: 11 },
          { label: 'Mai', value: 9 },
          { label: 'Juin', value: 10 },
          { label: 'Juil.', value: 7 },
          { label: 'Août', value: 6 }
        ];
      })();
    </script>`,
};

/** Reproduction exacte du bloc HTML de référence bivwak index.html (3 variantes) */
export const FullContent = {
  render: () => `
    <div style="display:flex;flex-wrap:wrap;gap:16px">
      <rasa-chart id="ch4"
        type="donut"
        heading="Sinistres par nature, 2026"
        donut-value="128"
        donut-label="dossiers"
        aria-label="Dégât des eaux 42 %, vol 26 %, bris de glace 18 %, autres 14 %"
      ></rasa-chart>
      <rasa-chart id="ch5"
        type="bars"
        heading="Dossiers ouverts par mois"
        aria-label="Mars 14, avril 19, mai 22, août 28"
      ></rasa-chart>
      <rasa-chart id="ch6"
        type="sparkline"
        heading="Délai moyen de traitement"
        subtitle="En jours, six derniers mois"
        start-label="Mars · 12 j"
        end-label="Août · 6 j"
        aria-label="Délai moyen : 12, 11, 9, 10, 7, 6 jours, tendance en baisse"
      ></rasa-chart>
    </div>
    <script>
      (function() {
        document.getElementById('ch4').segments = [
          { label: 'Dégât des eaux', value: 42 },
          { label: 'Vol', value: 26 },
          { label: 'Bris de glace', value: 18 },
          { label: 'Autres', value: 14 }
        ];
        document.getElementById('ch5').bars = [
          { label: 'Mars', value: 14 },
          { label: 'Avr.', value: 19 },
          { label: 'Mai', value: 22 },
          { label: 'Août', value: 28, highlighted: true }
        ];
        document.getElementById('ch6').points = [
          { label: 'Mars', value: 12 }, { label: 'Avr.', value: 11 },
          { label: 'Mai', value: 9 }, { label: 'Juin', value: 10 },
          { label: 'Juil.', value: 7 }, { label: 'Août', value: 6 }
        ];
      })();
    </script>`,
};
