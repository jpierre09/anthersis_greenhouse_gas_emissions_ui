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

 
  countries: string[] = [];
  emissionTypes: string[] = [];
  years: number[] = [];
  activities: string[] = [];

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
        this.extractFilterOptions();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  
  extractFilterOptions() {
    const countriesSet = new Set<string>();
    const emissionTypesSet = new Set<string>();
    const yearsSet = new Set<number>();
    const activitiesSet = new Set<string>();

    this.emissions.forEach((e) => {
      if (e.country?.country_name) countriesSet.add(e.country.country_name);
      if (e.emission_type?.emission_code) emissionTypesSet.add(e.emission_type.emission_code);
      if (e.year) yearsSet.add(e.year);
      if (e.activity) activitiesSet.add(e.activity);
    });

    this.countries = Array.from(countriesSet).sort();
    this.emissionTypes = Array.from(emissionTypesSet).sort();
    this.years = Array.from(yearsSet).sort((a, b) => a - b);
    this.activities = Array.from(activitiesSet).sort();
  }

  applyFilters() {
    this.loadEmissions();
  }

  clearFilters() {
    this.filters = { country: '', emission_type: '', year: '', activity: '' };
    this.loadEmissions();
  }
}
