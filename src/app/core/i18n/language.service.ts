import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CONTENT, Language } from './translations';

const STORAGE_KEY = 'ibtriz-language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly lang = signal<Language>(this.stored());
  readonly content = computed(() => CONTENT[this.lang()]);

  constructor() { this.applyToDocument(); }

  set(lang: Language): void {
    this.lang.set(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* storage blocked: keep in memory */ }
    this.applyToDocument();
  }

  private stored(): Language {
    try { return localStorage.getItem(STORAGE_KEY) === 'pt' ? 'pt' : 'en'; } catch { return 'en'; }
  }

  private applyToDocument(): void {
    const { htmlLang, meta } = this.content();
    this.document.documentElement.lang = htmlLang;
    this.title.setTitle(meta.title);
    this.meta.updateTag({ name: 'description', content: meta.description });
    this.meta.updateTag({ property: 'og:title', content: meta.title });
    this.meta.updateTag({ property: 'og:description', content: meta.description });
  }
}
