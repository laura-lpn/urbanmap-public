import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { UrbanPoint } from '../models/urban-point.model';

@Injectable({
  providedIn: 'root',
})
export class UrbanData {
  private readonly http = inject(HttpClient);

  getHouses() {
    return this.http.get<UrbanPoint[]>('assets/data/houses.json');
  }

  getGraffiti() {
    return this.http.get<UrbanPoint[]>('assets/data/graffiti.json');
  }
}
