import { Component, inject } from '@angular/core';
import { AboutComponent } from './components/about.component';
import { ContactComponent } from './components/contact.component';
import { FocusComponent } from './components/focus.component';
import { HeroComponent } from './components/hero.component';
import { JourneyComponent } from './components/journey.component';
import { NavComponent } from './components/nav.component';
import { ProjectsComponent } from './components/projects.component';
import { ToolkitComponent } from './components/toolkit.component';
import { LanguageService } from './core/i18n/language.service';

@Component({
  selector: 'app-root',
  imports: [NavComponent, HeroComponent, AboutComponent, JourneyComponent, FocusComponent, ProjectsComponent, ToolkitComponent, ContactComponent],
  template: `
    <div class="grid-bg" aria-hidden="true"></div>
    <app-nav />
    <main id="main" tabindex="-1">
      <app-hero />
      <app-about />
      <app-journey />
      <app-focus />
      <app-projects />
      <app-toolkit />
      <app-contact />
    </main>
    <footer><span>ibtriz.exe</span> · {{ i18n.content().footer }}</footer>
  `,
})
export class AppComponent {
  protected readonly i18n = inject(LanguageService);
}
