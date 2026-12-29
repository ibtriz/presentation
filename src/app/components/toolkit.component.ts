import { Component, inject } from '@angular/core';
import { LanguageService } from '../core/i18n/language.service';

@Component({
  selector: 'app-toolkit',
  template: `
    @let t = i18n.content().toolkit;
    <section id="toolkit" class="section" aria-labelledby="toolkit-title">
      <p class="eyebrow">// {{ t.eyebrow }}</p>
      <h2 id="toolkit-title">{{ t.title }}</h2>
      <p class="intro">{{ t.note }}</p>
      <div class="grid four">
        @for (group of t.groups; track $index) {
          <article class="panel">
            <h3>{{ group.title }}</h3>
            <p class="tag">{{ group.description }}</p>
            <ul class="chips">@for (skill of group.skills; track skill) { <li>{{ skill }}</li> }</ul>
          </article>
        }
      </div>
      <h3 class="subheading">{{ t.milestonesTitle }}</h3>
      <ul class="milestones">
        @for (item of t.milestones; track item.name) {
          <li class="panel">
            <div><strong>{{ item.name }}</strong><p>{{ item.detail }}</p></div>
            <span class="status" [class.done]="item.status === 'completed'" [attr.data-status]="item.status">{{ item.label }}</span>
          </li>
        }
      </ul>
    </section>
  `,
})
export class ToolkitComponent {
  protected readonly i18n = inject(LanguageService);
}
