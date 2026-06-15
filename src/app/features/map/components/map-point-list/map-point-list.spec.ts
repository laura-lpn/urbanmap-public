import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapPointList } from './map-point-list';

describe('MapPointList', () => {
  let component: MapPointList;
  let fixture: ComponentFixture<MapPointList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapPointList],
    }).compileComponents();

    fixture = TestBed.createComponent(MapPointList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
