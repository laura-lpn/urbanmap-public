import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapPointDetail } from './map-point-detail';

describe('MapPointDetail', () => {
  let component: MapPointDetail;
  let fixture: ComponentFixture<MapPointDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapPointDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(MapPointDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
