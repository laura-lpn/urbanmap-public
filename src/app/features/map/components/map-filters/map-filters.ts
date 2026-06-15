import { Component, computed, input, output } from '@angular/core';
import { NgClass } from '@angular/common';

export type FilterType = 'single' | 'multi' | 'boolean';
export type BooleanFilterValue = 'VRAI' | 'FAUX' | null;

export interface FilterConfig {
  key: string;
  label: string;
  type: FilterType;
}

@Component({
  selector: 'app-map-filters',
  imports: [NgClass],
  templateUrl: './map-filters.html',
  styleUrl: './map-filters.css',
})
export class MapFilters {
  readonly mode = input<'houses' | 'graffiti'>('houses');
  readonly resultsCount = input<number>(0);
  readonly totalCount = input<number>(0);

  readonly filterConfig = input<FilterConfig[]>([]);
  readonly activeFilters = input<Record<string, string[]>>({});
  readonly getOptions = input<(key: string) => string[]>(() => []);

  readonly filterChanged = output<{
    key: string;
    value: string | null;
    type: FilterType;
  }>();

  readonly filtersReset = output<void>();

  readonly title = computed(() =>
    this.mode() === 'houses' ? 'Maisons toulousaines' : 'Graffiti & street art',
  );

  readonly subtitle = computed(() =>
    this.mode() === 'houses'
      ? 'Explorer les formes bâties, les faubourgs et les mutations.'
      : 'Explorer les œuvres, les artistes et les appropriations de l’espace public.',
  );

  isActive(key: string, value: string): boolean {
    return this.activeFilters()[key]?.includes(value) ?? false;
  }

  updateFilter(key: string, value: string, type: FilterType): void {
    this.filterChanged.emit({ key, value, type });
  }

  booleanValue(key: string): BooleanFilterValue {
    const value = this.activeFilters()[key]?.[0];

    if (value === 'VRAI' || value === 'FAUX') {
      return value;
    }

    return null;
  }

  setBoolean(key: string, value: BooleanFilterValue): void {
    this.filterChanged.emit({
      key,
      value,
      type: 'boolean',
    });
  }

  reset(): void {
    this.filtersReset.emit();
  }
}
