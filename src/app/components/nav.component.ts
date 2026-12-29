import { Component, DestroyRef, ElementRef, Injector, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { LanguageService } from '../core/i18n/language.service';
import { Language } from '../core/i18n/translations';

const SECTIONS = ['about', 'journey', 'focus', 'projects', 'toolkit', 'contact'] as const;

@Component({
  selector: 'app-nav',
  host: { '(document:keydown.escape)': 'closeMenu()' },
  template: `
    @let t = i18n.content().nav;
    <a class="skip" href="#main">{{ t.skip }}</a>
    <header class="topbar">
      <a class="logo" href="#home" (click)="open.set(false)">ibtriz<span>.exe</span></a>
      <button #toggle type="button" class="menu-toggle" aria-controls="primary-nav"
        [attr.aria-expanded]="open()" (click)="open.set(!open())">{{ t.menu }}</button>
      <nav id="primary-nav" [class.open]="open()" [attr.aria-label]="t.label">
        @for (id of sections; track id) {
          <a [href]="'#' + id" [class.active]="active() === id"
            [attr.aria-current]="active() === id ? 'location' : null" (click)="open.set(false)">{{ t.links[id] }}</a>
        }
      </nav>
      <div class="language" role="group" [attr.aria-label]="t.language">
        @for (option of languages; track option.code) {
          <button type="button" [attr.lang]="option.htmlLang" [class.active]="i18n.lang() === option.code"
            [attr.aria-pressed]="i18n.lang() === option.code" [attr.aria-label]="option.name"
            (click)="setLanguage(option.code)">{{ option.code.toUpperCase() }}</button>
        }
      </div>
    </header>
  `,
})
export class NavComponent {
  protected readonly i18n = inject(LanguageService);
  private readonly injector = inject(Injector);
  private readonly toggle = viewChild<ElementRef<HTMLButtonElement>>('toggle');

  protected readonly sections = SECTIONS;
  protected readonly languages = [
    { code: 'en', htmlLang: 'en', name: 'English' },
    { code: 'pt', htmlLang: 'pt-BR', name: 'Português' },
  ] as const;
  protected readonly open = signal(false);
  protected readonly active = signal('');

  constructor() {
    const update = () => this.active.set(this.currentSection());
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    afterNextRender(update);
    inject(DestroyRef).onDestroy(() => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    });
  }

  protected closeMenu(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.toggle()?.nativeElement.focus();
  }

  /** Translated text changes heights, so keep the current section where it was on screen. */
  protected setLanguage(lang: Language): void {
    const section = document.getElementById(this.active());
    const before = section?.getBoundingClientRect().top;
    this.i18n.set(lang);
    if (!section || before === undefined) return;
    afterNextRender(() => window.scrollBy({ top: section.getBoundingClientRect().top - before, behavior: 'instant' }),
      { injector: this.injector });
  }

  private currentSection(): string {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) return SECTIONS[SECTIONS.length - 1];
    const line = window.innerHeight * 0.35;
    return [...SECTIONS].reverse().find(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) ?? '';
  }
}
