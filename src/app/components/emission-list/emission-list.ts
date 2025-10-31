import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmissionService, Emission } from '../../services/emission';
import { EmissionChartComponent } from '../emission-chart/emission-chart';

@Component({
  selector: 'app-emission-list',
  standalone: true,
  imports: [CommonModule, FormsModule, EmissionChartComponent],
  templateUrl: './emission-list.html',
  styleUrls: ['./emission-list.css']
})
export class EmissionListComponent implements OnInit {
  emissions: Emission[] = [];
  filters = {
    country: '',
    emission_type: '',
    year: '',
    activity: ''
  };
  loading = false;
  errorMessage = '';

  constructor(private emissionService: EmissionService) {}

  ngOnInit() {
    this.loadEmissions();
  }

  loadEmissions() {
    this.loading = true;
    this.errorMessage = '';

    const filtersToSend = {
      ...this.filters,
      year: this.filters.year ? Number(this.filters.year) : undefined
    };

    this.emissionService.getEmissions(filtersToSend).subscribe({
      next: (data) => {
        this.emissions = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  applyFilters() {
    this.loadEmissions();
  }

  clearFilters() {
    this.filters = { country: '', emission_type: '', year: '', activity: '' };
    this.loadEmissions();
  }
}
