import { TestBed } from '@angular/core/testing';

import { ExplorationModeService } from './exploration-mode';

describe('ExplorationModeService', () => {
  let service: ExplorationModeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExplorationModeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
