import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmissionService, Emission } from './emission';

describe('EmissionService', () => {
  let service: EmissionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EmissionService],
    });
    service = TestBed.inject(EmissionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch emissions data from the API', () => {
    const mockData: Emission[] = [
      {
        id: 1,
        year: 2015,
        emissions: 5.2,
        emission_type: { emission_code: 'CO2', description: 'Carbon Dioxide' },
        country: { country_name: 'United Kingdom', country_code: 'UK' },
        activity: 'Air Travel',
      },
    ];

    service.getEmissions().subscribe((data) => {
      expect(data).toEqual(mockData);
      expect(data[0].year).toBe(2015);
    });

    const req = httpMock.expectOne((r) =>
      r.url.includes('/emissions')
    ); 
    expect(req.request.method).toBe('GET');
    req.flush(mockData);
  });
});
