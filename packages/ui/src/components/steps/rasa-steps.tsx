import { Component, Prop, h } from '@stencil/core';
import { messageQueueService } from '../../store/message-queue';

export interface StepItem {
  /** Intitulé de l'étape */
  label: string;
  /** Note explicative */
  note?: string;
  /** Libellé "étape en cours" */
  now?: string;
  /** Statut : done | current | todo */
  status: 'done' | 'current' | 'todo';
}

/**
 * rasa-steps — Liste ordonnée d'étapes d'un parcours affichée dans un message bot.
 *
 * @prop steps - Tableau JSON des étapes [{ label, note?, now?, status }]
 */
@Component({
  tag: 'rasa-steps',
  styleUrl: 'rasa-steps.scss',
  shadow: true,
})
export class RasaSteps {
  /** Étapes du parcours (JSON array ou objet JS) */
  @Prop() steps: StepItem[] | string = [];

  componentDidLoad() {
    messageQueueService.completeRendering();
  }

  private getSteps(): StepItem[] {
    if (typeof this.steps === 'string') {
      try { return JSON.parse(this.steps); } catch { return []; }
    }
    return this.steps || [];
  }

  private renderDoneIcon() {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7"/>
      </svg>
    );
  }

  render() {
    const steps = this.getSteps();
    return (
      <ol class="steps">
        {steps.map((step, index) => (
          <li
            class={`steps__item steps__item--${step.status}`}
            data-last={index === steps.length - 1 ? '' : undefined}
            aria-current={step.status === 'current' ? 'step' : undefined}
          >
            <span class="steps__marker" aria-hidden="true">
              {step.status === 'done' ? this.renderDoneIcon() : null}
            </span>
            <span class="steps__body">
              <span class="steps__label">{step.label}</span>
              {step.now && <span class="steps__now">{step.now}</span>}
              {step.note && <span class="steps__note">{step.note}</span>}
            </span>
          </li>
        ))}
      </ol>
    );
  }
}
