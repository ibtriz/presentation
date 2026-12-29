import { Component, inject } from '@angular/core';
import { LanguageService } from '../core/i18n/language.service';

@Component({
  selector: 'app-contact',
  template: `
    @let t = i18n.content().contact;
    <section id="contact" class="section contact" aria-labelledby="contact-title">
      <p class="eyebrow">// {{ t.eyebrow }}</p>
      <h2 id="contact-title">{{ t.title }}</h2>
      <p>{{ t.text }}</p>
      <ul class="actions">
        @for (link of links; track link.url; let first = $first) {
          <li><a class="button" [class.primary]="first" [class.secondary]="!first" [href]="link.url"
            target="_blank" rel="noopener noreferrer">{{ link.label }} ↗<span class="sr-only"> {{ t.newTab }}</span></a></li>
        }
      </ul>
    </section>
  `,
})
export class ContactComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly links = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/beatriz-francelino/' },
    { label: 'GitHub', url: 'https://github.com/ibtriz' },
    { label: 'HackerRank', url: 'https://www.hackerrank.com/profile/ibtriz' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/ibtriz/' },
    { label: 'AWS Builder Center', url: 'https://builder.aws.com/community/@ibtrizz?tab=badges' },
  ];
}
