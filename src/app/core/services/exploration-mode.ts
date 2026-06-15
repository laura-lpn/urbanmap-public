import { Injectable, computed, signal } from '@angular/core';
import { ExplorationMode } from '../models/exploration-mode.type';

@Injectable({
  providedIn: 'root',
})
export class ExplorationModeService {
  readonly mode = signal<ExplorationMode>('houses');

  readonly isHouses = computed(() => this.mode() === 'houses');
  readonly isGraffiti = computed(() => this.mode() === 'graffiti');

  setMode(mode: ExplorationMode): void {
    this.mode.set(mode);
  }

  toggleMode(): void {
    this.mode.update((current) => (current === 'houses' ? 'graffiti' : 'houses'));
  }
}
