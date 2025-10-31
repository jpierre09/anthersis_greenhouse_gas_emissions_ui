import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environments';

export interface Emission {
  id: number;
  emissions: number;
  emission_type: {
    emission_code: string;
    description: string;
  };
  country: {
    country_name: string;
    country_code: string;
  };
  activity: string;
  year: number;
}

@Injectable({
  providedIn: 'root'
})
export class EmissionService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getEmissions(filters?: { country?: string; emission_type?: string; year?: number; activity?: string }): Observable<Emission[]> {
    let params = '';

    if (filters) {
      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) queryParams.append(key, String(value));
      });
      params = '?' + queryParams.toString();
    }

    return this.http.get<any>(`${this.apiUrl}${params}`).pipe(
      map((response) => {
        // Normaliza la respuesta: si viene {results: [...]}, usa eso
        if (response && response.results) {
          return response.results as Emission[];
        }
        return response as Emission[];
      }),
      catchError(this.handleError)
    );
  }

  getEmissionById(id: number): Observable<Emission> {
    return this.http.get<Emission>(`${this.apiUrl}${id}/`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    console.error('API Error:', error);
    return throwError(() => new Error('Failed to fetch emissions data. Please try again.'));
  }
}
