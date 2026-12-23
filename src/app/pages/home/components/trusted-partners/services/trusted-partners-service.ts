import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Partner } from '../models/partners';

@Service()
export class TrustedPartnersService {
    partners='partners.json';
    private httpClient = inject(HttpClient);

    getPartners(){
        return this.httpClient.get<Partner[]>(this.partners);
    }
}
