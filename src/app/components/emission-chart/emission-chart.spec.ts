import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmissionChart } from './emission-chart';

describe('EmissionChart', () => {
  let component: EmissionChart;
  let fixture: ComponentFixture<EmissionChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmissionChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmissionChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
