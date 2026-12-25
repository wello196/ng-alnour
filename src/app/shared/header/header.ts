
import { DOCUMENT } from '@angular/common';
import { Component, inject, LOCALE_ID, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  isOpen = signal(false);

  private document = inject(DOCUMENT);
  private locale = inject(LOCALE_ID);

  get currentLanguage(): string {
    return this.locale === 'de' ? 'DE' : 'EN';
  }

  get languageSwitchUrl(): string {
    const { pathname, search, hash } = this.document.location;

    const targetPath =
      this.locale === 'de'
        ? pathname.replace(/^\/de(?=\/|$)/, '') || '/'
        : pathname === '/'
          ? '/de/'
          : `/de${pathname}`;

    return `${targetPath}${search}${hash}`;
  }
}
