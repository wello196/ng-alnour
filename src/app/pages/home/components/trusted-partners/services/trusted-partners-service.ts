import { HttpClient } from '@angular/common/http';
import { inject, Injectable, LOCALE_ID } from '@angular/core';
import { Partner } from '../models/partners';

@Injectable({
  providedIn: 'root',
})
export class TrustedPartnersService {
  private readonly httpClient = inject(HttpClient);
  private readonly locale = inject(LOCALE_ID);

  private readonly partners =
    this.locale === 'de' ? 'partners.de.json' : 'partners.json';

  getPartners() {
    return this.httpClient.get<Partner[]>(this.partners);
  }
}

