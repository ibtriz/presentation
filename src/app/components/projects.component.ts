import { Component, inject } from '@angular/core';
import { LanguageService } from '../core/i18n/language.service';

@Component({
  selector: 'app-projects',
  template: `
    @let t = i18n.content().projects;
    <section id="projects" class="section" aria-labelledby="projects-title">
      <p class="eyebrow">// {{ t.eyebrow }}</p>
      <h2 id="projects-title">{{ t.title }}</h2>
      <p class="intro">{{ t.intro }}</p>
      <div class="grid two">
        @for (project of t.items; track project.name) {
          <article class="panel project">
            <div class="project-top"><span>{{ project.category }}</span><span class="status">{{ t.status }}</span></div>
            <h3>{{ project.name }}</h3>
            <p>{{ project.summary }}</p>
            <p class="tag">{{ t.stack }}</p>
            <ul class="chips">@for (tech of project.stack; track tech) { <li>{{ tech }}</li> }</ul>
            <details>
              <summary>{{ t.overview }}</summary>
              <h4>{{ t.problem }}</h4><p>{{ project.problem }}</p>
              <h4>{{ t.why }}</h4><p>{{ project.why }}</p>
              <h4>{{ t.structure }}</h4><p>{{ project.structure }}</p>
              <h4>{{ t.decisions }}</h4>
              <ul class="bullets">@for (decision of project.decisions; track decision) { <li>{{ decision }}</li> }</ul>
            </details>
            <a class="button secondary" [href]="project.url" target="_blank" rel="noopener noreferrer"
              [attr.aria-label]="t.repo + ': ' + project.name + ', ' + t.repoLabel">{{ t.repo }} ↗</a>
          </article>
        }
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  protected readonly i18n = inject(LanguageService);
}
