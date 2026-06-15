import { Component, computed, effect, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';

import { ExplorationModeService } from '../../../core/services/exploration-mode';
import { ExplorationMode } from '../../../core/models/exploration-mode.type';

import { MapCanvas } from '../components/map-canvas/map-canvas';
import { MapFilters } from '../components/map-filters/map-filters';
import { FilterConfig } from '../components/map-filters/map-filters';
import { MapPointDetail } from '../components/map-point-detail/map-point-detail';

import { MapPoint } from '../models/map-point.model';
import { UrbanPoint } from '../models/urban-point.model';
import { UrbanData } from '../services/urban-data';

@Component({
  selector: 'app-map-page',
  imports: [NgClass, MapCanvas, MapFilters, MapPointDetail],
  templateUrl: './map-page.html',
  styleUrl: './map-page.css',
})
export class MapPage {
  readonly explorationMode = inject(ExplorationModeService);
  private readonly urbanData = inject(UrbanData);

  readonly houses = signal<UrbanPoint[]>([]);
  readonly graffiti = signal<UrbanPoint[]>([]);

  readonly selectedPointId = signal<string | null>(null);

  readonly activeFilters = signal<Record<string, string[]>>({});

  readonly mobileFiltersOpen = signal(false);

  readonly activeData = computed(() =>
    this.explorationMode.isHouses() ? this.houses() : this.graffiti(),
  );

  readonly points = computed<MapPoint[]>(() =>
    this.filteredData().map((item) => ({
      id: item.id,
      kind: item.kind,
      title: item.map.title || String(item.detail['address'] || item.id),
      subtitle: item.map.district,
      lat: item.map.lat,
      lng: item.map.lng,
      district: item.map.district,
      image: item.map.image,
      source: item,
    })),
  );

  readonly selectedPoint = computed<MapPoint | null>(() => {
    const selectedId = this.selectedPointId();

    if (!selectedId) {
      return null;
    }

    return this.points().find((point) => point.id === selectedId) ?? null;
  });

  constructor() {
    this.urbanData.getHouses().subscribe((data) => {
      this.houses.set(data);
    });

    this.urbanData.getGraffiti().subscribe((data) => {
      this.graffiti.set(data);
    });

    effect(() => {
      this.explorationMode.mode();
      this.selectedPointId.set(null);
    });
  }

  setMode(mode: ExplorationMode): void {
    this.explorationMode.setMode(mode);
    this.activeFilters.set({});
  }

  handlePointSelection(point: MapPoint): void {
    this.selectedPointId.set(point.id);
  }

  clearSelection(): void {
    this.selectedPointId.set(null);
  }

  openMobileFilters(): void {
    this.mobileFiltersOpen.set(true);
  }

  closeMobileFilters(): void {
    this.mobileFiltersOpen.set(false);
  }

  readonly filterConfig = computed<FilterConfig[]>(() => {
    if (this.explorationMode.isHouses()) {
      return [
        { key: 'district', label: 'Quartier', type: 'multi' },
        { key: 'levels', label: 'Niveaux', type: 'single' },
        { key: 'oculi', label: 'Oculi', type: 'boolean' },
        { key: 'oculi_shape', label: 'Forme oculi', type: 'single' },
        { key: 'extension', label: 'Extension', type: 'boolean' },
      ];
    }

    return [
      { key: 'district', label: 'Quartier', type: 'multi' },
      { key: 'year', label: 'Année', type: 'single' },
      { key: 'technique', label: 'Technique', type: 'single' },
      { key: 'covered', label: 'Recouvert', type: 'boolean' },
    ];
  });

  readonly filteredData = computed(() => {
    const filters = this.activeFilters();

    return this.activeData().filter((point) =>
      Object.entries(filters).every(([key, values]) => {
        if (!values.length) return true;
        return values.includes(String(point.filters[key]));
      }),
    );
  });

  getFilterOptions(key: string): string[] {
    return [
      ...new Set(
        this.activeData()
          .map((point) => point.filters[key])
          .filter((value) => value !== null && value !== undefined && value !== '')
          .map(String),
      ),
    ].sort();
  }

  setFilter(key: string, value: string | null, type: 'single' | 'multi' | 'boolean'): void {
    this.activeFilters.update((current) => {
      const next = { ...current };
      const currentValues = next[key] ?? [];

      if (type === 'boolean') {
        if (value === null) {
          delete next[key];
        } else {
          next[key] = [value];
        }

        return next;
      }

      if (type === 'single') {
        if (currentValues.includes(value ?? '')) {
          delete next[key];
        } else if (value) {
          next[key] = [value];
        }

        return next;
      }

      if (type === 'multi' && value) {
        const updatedValues = currentValues.includes(value)
          ? currentValues.filter((item) => item !== value)
          : [...currentValues, value];

        if (updatedValues.length === 0) {
          delete next[key];
        } else {
          next[key] = updatedValues;
        }
      }

      return next;
    });

    this.selectedPointId.set(null);
  }

  resetFilters(): void {
    this.activeFilters.set({});
    this.selectedPointId.set(null);
  }
}
