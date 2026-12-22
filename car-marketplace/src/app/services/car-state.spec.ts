import { TestBed } from '@angular/core/testing';
import { CarState } from './car-state';

describe('CarState', () => {
  let service: CarState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
