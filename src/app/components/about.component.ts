import { Component, inject } from '@angular/core';
import { LanguageService } from '../core/i18n/language.service';

@Component({
  selector: 'app-about',
  template: `
    @let t = i18n.content().about;
    <section id="about" class="section" aria-labelledby="about-title">
      <p class="eyebrow">// {{ t.eyebrow }}</p>
      <h2 id="about-title">{{ t.title }}</h2>
      <div class="grid three">
        @for (block of t.blocks; track $index) {
          <article class="panel">
            <h3>{{ block.title }}</h3>
            @for (paragraph of block.text; track $index) { <p>{{ paragraph }}</p> }
          </article>
        }
      </div>
    </section>
  `,
})
export class AboutComponent {
  protected readonly i18n = inject(LanguageService);
}
