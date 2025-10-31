import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmissionListComponent } from './components/emission-list/emission-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, EmissionListComponent],
  template: `
    <div class="container mt-4">
      <app-emission-list></app-emission-list>
    </div>
  `,
})
export class AppComponent {}

