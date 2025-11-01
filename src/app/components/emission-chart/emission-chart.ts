import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { Emission } from '../../services/emission';

Chart.register(...registerables);

@Component({
  selector: 'app-emission-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emission-chart.html',
  styleUrls: ['./emission-chart.css']
})
export class EmissionChartComponent implements OnChanges {
  @Input() emissions: Emission[] = [];
  chart: any;

  ngOnChanges() {
    if (this.emissions && this.emissions.length > 0) {
      this.renderChart();
    }
  }

  renderChart() {
    const ctx = document.getElementById('emissionChart') as HTMLCanvasElement;

    if (this.chart) {
      this.chart.destroy();
    }

    const labels = this.emissions.map(e => e.year);
    const values = this.emissions.map(e => e.emissions);

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Emissions',
            data: values,
            borderColor: 'rgba(241, 90, 91, 1)',
            backgroundColor: 'rgba(241, 90, 91, 0.2)', 
            fill: true,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: 'top',
          },
        },
        scales: {
          x: {
            title: { display: true, text: 'Year' },
          },
          y: {
            title: { display: true, text: 'Emissions (tons)' },
            beginAtZero: true,
          },
        },
      },
    });
  }
}
