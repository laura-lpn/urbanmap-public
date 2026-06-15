import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { GoogleMap } from '@angular/google-maps';
import { GoogleMapsLoaderService } from '../../../../core/services/google-maps-loader';
import { MapPoint } from '../../models/map-point.model';
import { environment } from '../../../../../environments/environment';
import { MarkerClusterer, SuperClusterAlgorithm } from '@googlemaps/markerclusterer';

@Component({
  selector: 'app-map-canvas',
  imports: [GoogleMap],
  templateUrl: './map-canvas.html',
  styleUrl: './map-canvas.css',
})
export class MapCanvas {
  readonly points = input<MapPoint[]>([]);
  readonly mode = input<'houses' | 'graffiti'>('houses');
  readonly selectedPointId = input<string | null>(null);

  readonly pointSelected = output<MapPoint>();

  readonly hoveredPoint = signal<MapPoint | null>(null);

  private readonly googleMapsLoader = inject(GoogleMapsLoaderService);
  readonly mapComponent = viewChild(GoogleMap);

  readonly isReady = signal(false);

  readonly center = signal<google.maps.LatLngLiteral>({
    lat: 43.6045,
    lng: 1.444,
  });

  readonly zoom = signal(13);

  private markerInstances: google.maps.marker.AdvancedMarkerElement[] = [];
  private clusterer?: MarkerClusterer;

  readonly mapOptions = computed<google.maps.MapOptions>(() => ({
    disableDefaultUI: false,
    clickableIcons: false,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
    zoomControl: true,
    gestureHandling: 'greedy',
    mapId: environment.googleMapsMapId,
  }));

  constructor() {
    effect((onCleanup) => {
      let cancelled = false;

      this.googleMapsLoader
        .load()
        .then(() => {
          if (!cancelled) {
            this.isReady.set(true);
          }
        })
        .catch((error) => {
          console.error('Google Maps loading error:', error);
        });

      onCleanup(() => {
        cancelled = true;
      });
    });

    effect(async () => {
      if (!this.isReady()) return;

      const map = this.mapComponent()?.googleMap;
      if (!map) return;

      const selectedId = this.selectedPointId();
      const points = this.points();
      const mode = this.mode();

      if (selectedId) {
        this.hoveredPoint.set(null);
      }

      const { AdvancedMarkerElement } = (await google.maps.importLibrary(
        'marker',
      )) as google.maps.MarkerLibrary;

      this.clearMarkers();

      for (const point of points) {
        const isSelected = selectedId === point.id;
        const content = this.buildMarkerContent(mode, isSelected);

        const marker = new AdvancedMarkerElement({
          position: this.getDisplayPosition(point, points),
          content,
        });

        marker.addListener('click', () => {
          this.hoveredPoint.set(null);
          this.pointSelected.emit(point);
        });

        content.addEventListener('mouseenter', () => {
          this.hoveredPoint.set(point);
        });

        content.addEventListener('mouseleave', () => {
          this.hoveredPoint.set(null);
        });

        this.markerInstances.push(marker);
      }

      this.clusterer = new MarkerClusterer({
        map,
        markers: this.markerInstances,
        algorithm: new SuperClusterAlgorithm({
          radius: 35,
          maxZoom: 15,
        }),
        renderer: {
          render: ({ count, position }) => {
            const content = this.buildClusterContent(mode, count);

            return new AdvancedMarkerElement({
              position,
              content,
              title: `${count} éléments`,
            });
          },
        },
      });

      this.fitMapToPoints(points);

      const selectedPoint = points.find((item) => item.id === selectedId);

      if (selectedPoint) {
        const nextCenter = { lat: selectedPoint.lat, lng: selectedPoint.lng };
        this.center.set(nextCenter);

        queueMicrotask(() => {
          map.panTo(nextCenter);
          map.setZoom(Math.max(map.getZoom() ?? 12, 16));
        });
      }
    });
  }
  private fitMapToPoints(points: MapPoint[]): void {
    const map = this.mapComponent()?.googleMap;
    if (!map || points.length === 0) return;

    if (points.length === 1) {
      const point = points[0];
      const position = { lat: point.lat, lng: point.lng };

      map.panTo(position);
      map.setZoom(16);
      return;
    }

    const bounds = new google.maps.LatLngBounds();

    for (const point of points) {
      bounds.extend({
        lat: point.lat,
        lng: point.lng,
      });
    }

    map.fitBounds(bounds, {
      top: 80,
      right: 80,
      bottom: 80,
      left: 80,
    });

    const listener = google.maps.event.addListenerOnce(map, 'idle', () => {
      if ((map.getZoom() ?? 13) > 16) {
        map.setZoom(16);
      }

      google.maps.event.removeListener(listener);
    });
  }

  private getDisplayPosition(point: MapPoint, allPoints: MapPoint[]): google.maps.LatLngLiteral {
    const samePositionPoints = allPoints.filter(
      (item) => item.lat === point.lat && item.lng === point.lng,
    );

    if (samePositionPoints.length === 1) {
      return { lat: point.lat, lng: point.lng };
    }

    const index = samePositionPoints.findIndex((item) => item.id === point.id);
    const angle = (index / samePositionPoints.length) * Math.PI * 2;
    const offset = 0.00008;

    return {
      lat: point.lat + Math.sin(angle) * offset,
      lng: point.lng + Math.cos(angle) * offset,
    };
  }

  getPreviewImage(point: MapPoint): string | null {
    if (!point.image) {
      return null;
    }

    if (point.image.startsWith('http') || point.image.startsWith('/')) {
      return point.image;
    }

    const folder = this.mode() === 'houses' ? 'houses' : 'graffiti';

    return `/assets/images/${folder}/${point.image}`;
  }

  private buildMarkerContent(mode: 'houses' | 'graffiti', isSelected: boolean): HTMLElement {
    const el = document.createElement('div');
    el.className = `advanced-marker ${mode} ${isSelected ? 'selected' : ''}`;
    return el;
  }

  private buildClusterContent(mode: 'houses' | 'graffiti', count: number): HTMLElement {
    const el = document.createElement('div');
    el.className = `marker-cluster ${mode}`;

    const label = document.createElement('span');
    label.textContent = String(count);
    el.appendChild(label);

    return el;
  }

  private clearMarkers(): void {
    this.clusterer?.clearMarkers();
    this.clusterer = undefined;

    for (const marker of this.markerInstances) {
      marker.map = null;
    }

    this.markerInstances = [];
  }
}
