import { Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { MapPoint } from '../../models/map-point.model';

@Component({
  selector: 'app-map-point-list',
  imports: [NgClass],
  templateUrl: './map-point-list.html',
  styleUrl: './map-point-list.css',
})
export class MapPointList {
  readonly points = input<MapPoint[]>([]);
  readonly selectedPointId = input<string | null>(null);
  readonly mode = input<'houses' | 'graffiti'>('houses');

  readonly pointSelected = output<MapPoint>();

  selectPoint(point: MapPoint): void {
    this.pointSelected.emit(point);
  }
}
