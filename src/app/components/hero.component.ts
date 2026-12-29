import { Component, inject } from '@angular/core';
import { LanguageService } from '../core/i18n/language.service';

@Component({
  selector: 'app-hero',
  template: `
    @let t = i18n.content().hero;
    <section id="home" class="section hero" aria-labelledby="hero-title">
      <p class="eyebrow role">&gt; {{ t.role }}</p>
      <h1 id="hero-title">Beatriz <span>Francelino</span></h1>
      <p class="statement">{{ t.statement }}</p>
      <p class="lead">{{ t.description }}</p>
      <ul class="chips">@for (label of t.labels; track label) { <li>{{ label }}</li> }</ul>
      <div class="actions">
        <a class="button primary" href="#projects">{{ t.primary }}</a>
        <a class="button secondary" href="#contact">{{ t.secondary }}</a>
      </div>
    </section>
  `,
})
export class HeroComponent {
  protected readonly i18n = inject(LanguageService);
}
