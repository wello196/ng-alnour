import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Footer } from '../../shared/footer/footer';
import { Header } from '../../shared/header/header';
import { TechnicalTableComponent } from './components/technical-table/technical-table';
import { TechnicalTable } from './models/technical-table.model';

@Component({
  selector: 'app-technical-information',
  standalone: true,
  templateUrl: './technical-information.html',
  styleUrl: './technical-information.css',
  imports: [TechnicalTableComponent, Header, Footer],
})
export class TechnicalInformation {
  private readonly http = inject(HttpClient);

  readonly tables = signal<TechnicalTable[]>([]);
  readonly isLoading = signal(false);
  readonly error = signal(false);

  private readonly tablePaths = [
    '/technical-information/wedge-belts.json',
    '/technical-information/wedge-belts-usa.json',
    '/technical-information/moulded-cogged-belts.json',
    '/technical-information/moulded-cogged-belts-usa.json',
    '/technical-information/moulded-cogged-belts-standard.json',
    '/technical-information/standard-v-belts.json',
    '/technical-information/kraftbands-wedge-usa.json',
    '/technical-information/kraftbands-wedge.json',
    '/technical-information/kraftbands.json',
    '/technical-information/kraftbands-ha-hd.json',
    '/technical-information/double-v-belts.json',
    '/technical-information/double-v-belts-special.json',
  ];

  constructor() {
    this.loadTables();
  }

  loadTables(): void {
    this.isLoading.set(true);
    this.error.set(false);

    const requests = this.tablePaths.map(path =>
      this.http.get<TechnicalTable>(path)
    );

    forkJoin(requests).subscribe({
      next: tables => {
        this.tables.set(tables);
        this.isLoading.set(false);
      },
      error: err => {
        console.error('Failed to load technical information:', err);

        this.tables.set([]);
        this.error.set(true);
        this.isLoading.set(false);
      },
    });
  }
}