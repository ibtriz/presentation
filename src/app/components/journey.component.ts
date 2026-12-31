import { Component, inject } from '@angular/core';
import { LanguageService } from '../core/i18n/language.service';

@Component({
  selector: 'app-journey',
  template: `
    @let t = i18n.content().journey;
    <section id="journey" class="section" aria-labelledby="journey-title">
      <p class="eyebrow">// {{ t.eyebrow }}</p>
      <h2 id="journey-title">{{ t.title }}</h2>
      <ol class="timeline">
        @for (step of t.steps; track $index) {
          <li>
            <p class="tag">{{ step.tag }}</p>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        }
      </ol>
    </section>
  `,
})
export class JourneyComponent {
  protected readonly i18n = inject(LanguageService);
}
