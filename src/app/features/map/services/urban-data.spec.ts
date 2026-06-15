import { TestBed } from '@angular/core/testing';

import { UrbanData } from './urban-data';

describe('UrbanData', () => {
  let service: UrbanData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UrbanData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
