import { Component, input } from '@angular/core';
import { TechnicalTable } from '../../models/technical-table.model';

@Component({
  imports: [],
  selector: 'app-technical-table',
  styleUrl: './technical-table.css',
  templateUrl: './technical-table.html',
})
export class TechnicalTableComponent {
  data = input.required<TechnicalTable>();
}
