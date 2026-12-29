import { Component, inject } from '@angular/core';
import { LanguageService } from '../core/i18n/language.service';

@Component({
  selector: 'app-focus',
  template: `
    @let t = i18n.content().focus;
    <section id="focus" class="section" aria-labelledby="focus-title">
      <p class="eyebrow">// {{ t.eyebrow }}</p>
      <h2 id="focus-title">{{ t.title }}</h2>
      <div class="focus-grid">
        @for (area of t.areas; track $index; let i = $index) {
          <article class="panel" [class.primary-focus]="i === 0">
            <p class="tag">0{{ i + 1 }} · {{ area.level }}</p>
            <h3>{{ area.title }}</h3>
            <p>{{ area.description }}</p>
            <ul class="chips">@for (topic of area.topics; track topic) { <li>{{ topic }}</li> }</ul>
          </article>
        }
      </div>
    </section>
  `,
})
export class FocusComponent {
  protected readonly i18n = inject(LanguageService);
}
