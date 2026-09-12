import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface DonutSegment {
  label: string;
  value: number; // pourcentage 0-100
  color?: string;
}

export interface BarItem {
  label: string;
  value: number;
  maxValue?: number;
  highlighted?: boolean;
}

export interface SparklinePoint {
  label: string;
  value: number;
}

/**
 * rasa-chart — Graphiques CSS/SVG pur (donut, barres, courbe de tendance).
 * Aucune bibliothèque externe, rendu entièrement en CSS et SVG statique.
 *
 * @prop type     - Type : donut | bars | sparkline
 * @prop heading  - Titre du graphique
 * @prop subtitle - Sous-titre (sparkline uniquement)
 * @prop ariaLabel - Description accessible complète du graphique
 *
 * Pour donut : prop `segments` [{ label, value (%), color? }]
 *              prop `donutValue` (valeur centrale), `donutLabel` (libellé central)
 *
 * Pour bars  : prop `bars` [{ label, value, maxValue?, highlighted? }]
 *
 * Pour sparkline : prop `points` [{ label, value }]
 *                  prop `startLabel`, `endLabel`
 */
@Component({
  tag: 'rasa-chart',
  styleUrl: 'rasa-chart.scss',
  shadow: true,
})
export class RasaChart {
  @Prop() type: 'donut' | 'bars' | 'sparkline' = 'bars';
  @Prop() heading: string = '';
  @Prop() subtitle: string = '';
  @Prop() ariaLabel: string = '';

  // Donut
  @Prop() segments: DonutSegment[] | string = [];
  @Prop() donutValue: string = '';
  @Prop() donutLabel: string = '';

  // Bars
  @Prop() bars: BarItem[] | string = [];

  // Sparkline
  @Prop() points: SparklinePoint[] | string = [];
  @Prop() startLabel: string = '';
  @Prop() endLabel: string = '';

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private parse<T>(prop: T[] | string): T[] {
    if (typeof prop === 'string') {
      try { return JSON.parse(prop); } catch { return []; }
    }
    return (prop as T[]) || [];
  }

  private renderDonut() {
    const segments = this.parse<DonutSegment>(this.segments);
    const colors = ['var(--color-primary, #003964)', '#1e40af', '#92400e', 'var(--color-secondary-30, #d1d5db)'];
    let cumulative = 0;
    const gradient = segments.map((seg, i) => {
      const start = cumulative;
      cumulative += seg.value;
      const color = seg.color || colors[i % colors.length];
      return `${color} ${start}% ${cumulative}%`;
    }).join(', ');

    return (
      <div class="chart">
        {this.heading && <span class="chart__title">{this.heading}</span>}
        <div class="chart__donut-row">
          <div class="chart__donut" role="img" aria-label={this.ariaLabel}
               style={{ background: `conic-gradient(${gradient})` }}>
            <div class="chart__donut-hole">
              {this.donutValue && <span class="chart__donut-value">{this.donutValue}</span>}
              {this.donutLabel && <span class="chart__donut-label">{this.donutLabel}</span>}
            </div>
          </div>
          <ul class="chart__legend">
            {segments.map((seg, i) => (
              <li class="chart__legend-item">
                <span class="chart__dot" style={{ background: seg.color || colors[i % colors.length] }} aria-hidden="true"></span>
                <span class="chart__legend-label">{seg.label}</span>
                <span class="chart__legend-value">{seg.value} %</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  private renderBars() {
    const bars = this.parse<BarItem>(this.bars);
    const maxVal = Math.max(...bars.map(b => b.maxValue || b.value), 1);

    return (
      <div class="chart">
        {this.heading && <span class="chart__title">{this.heading}</span>}
        <div class="chart__bars" role="img" aria-label={this.ariaLabel}>
          {bars.map(bar => (
            <div class="chart__bar-col">
              <span class="chart__bar-value">{bar.value}</span>
              <span class={`chart__bar ${bar.highlighted ? 'chart__bar--highlighted' : ''}`}
                    style={{ height: `${(bar.value / maxVal) * 100}%` }}>
              </span>
              <span class="chart__bar-label">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  private renderSparkline() {
    const points = this.parse<SparklinePoint>(this.points);
    if (points.length < 2) return null;

    const values = points.map(p => p.value);
    const minV = Math.min(...values);
    const maxV = Math.max(...values);
    const range = maxV - minV || 1;
    const width = 240;
    const height = 64;
    const step = width / (points.length - 1);

    const ptStr = points.map((p, i) => {
      const x = i * step;
      const y = height - ((p.value - minV) / range) * (height - 8) - 4;
      return `${x},${y}`;
    }).join(' ');

    const lastPt = ptStr.split(' ').pop().split(',');

    return (
      <div class="chart">
        {this.heading && <span class="chart__title">{this.heading}</span>}
        {this.subtitle && <span class="chart__subtitle">{this.subtitle}</span>}
        <svg class="chart__sparkline" viewBox={`0 0 ${width} ${height}`}
             preserveAspectRatio="none" role="img" aria-label={this.ariaLabel}>
          <polyline points={ptStr} fill="none" stroke="var(--color-primary, #003964)"
                    stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx={lastPt[0]} cy={lastPt[1]} r="4" fill="var(--color-primary, #003964)"/>
        </svg>
        {(this.startLabel || this.endLabel) && (
          <div class="chart__sparkline-row">
            {this.startLabel && <span>{this.startLabel}</span>}
            {this.endLabel && <span>{this.endLabel}</span>}
          </div>
        )}
      </div>
    );
  }

  render() {
    if (this.type === 'donut') return this.renderDonut();
    if (this.type === 'sparkline') return this.renderSparkline();
    return this.renderBars();
  }
}
