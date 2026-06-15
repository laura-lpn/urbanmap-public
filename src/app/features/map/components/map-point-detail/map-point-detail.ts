import { Component, computed, input, output } from '@angular/core';
import { NgClass } from '@angular/common';

import { MapPoint } from '../../models/map-point.model';
import { UrbanPoint } from '../../models/urban-point.model';

type DetailEntry = [string, unknown];

interface DetailGroup {
  title: string;
  entries: DetailEntry[];
}

@Component({
  selector: 'app-map-point-detail',
  imports: [NgClass],
  templateUrl: './map-point-detail.html',
  styleUrl: './map-point-detail.css',
})
export class MapPointDetail {
  readonly point = input<MapPoint | null>(null);
  readonly mode = input<'houses' | 'graffiti'>('houses');

  readonly closed = output<void>();

  readonly source = computed(() => this.point()?.source as UrbanPoint | undefined);

  readonly imageUrl = computed(() => {
    const point = this.point();

    if (!point?.image) {
      return null;
    }

    return this.mode() === 'houses'
      ? `assets/images/houses/${point.image}`
      : `assets/images/graffiti/${point.image}`;
  });

  formatDetailValue(value: unknown): string {
    if (value === 'VRAI') return 'Oui';
    if (value === 'FAUX') return 'Non';

    return String(value);
  }

  readonly detailEntries = computed(() => {
    const point = this.point();
    if (!point) return [];

    const source = point.source as UrbanPoint;

    return Object.entries(source.detail ?? {}).filter(([, value]) => {
      return value !== null && value !== undefined && String(value).trim() !== '';
    });
  });

  readonly detailGroups = computed<DetailGroup[]>(() => {
    const point = this.point();
    if (!point) return [];

    const source = point.source as UrbanPoint;
    const detail = source.detail ?? {};

    if (this.mode() === 'houses') {
      return [
        {
          title: 'Structure',
          entries: [
            ['mitoyennete', detail['mitoyennete']],
            ['levels', detail['levels']],
            ['travees', detail['travees']],
          ] as DetailEntry[],
        },
        {
          title: 'Matériaux',
          entries: [
            ['facade_material', detail['facade_material']],
            ['substructure_material', detail['substructure_material']],
            ['encadrement_material', detail['encadrement_material']],
          ] as DetailEntry[],
        },
        {
          title: 'Ouvertures',
          entries: [
            ['porte_position', detail['porte_position']],
            ['volets_type', detail['volets_type']],
            ['oculi', detail['oculi']],
            ['oculi_shape', detail['oculi_shape']],
          ] as DetailEntry[],
        },
        {
          title: 'Transformations',
          entries: [
            ['extension', detail['extension']],
            ['extension_type', detail['extension_type']],
            ['extension_material', detail['extension_material']],
            ['decorations', detail['decorations']],
          ] as DetailEntry[],
        },
        {
          title: 'Notes',
          entries: [['Détails', detail['notes']]] as DetailEntry[],
        },
      ];
    }

    return [
      {
        title: 'Œuvre',
        entries: [
          ['artist', detail['artist']],
          ['year', detail['year']],
          ['themes', detail['themes']],
        ] as DetailEntry[],
      },
      {
        title: 'Technique',
        entries: [
          ['technique', detail['technique']],
          ['support', detail['support']],
          ['dimensions', detail['dimensions']],
        ] as DetailEntry[],
      },
      {
        title: 'Contexte',
        entries: [
          ['status', detail['status']],
          ['covered', detail['covered']],
        ] as DetailEntry[],
      },
      {
        title: 'Localisation',
        entries: [
          ['district', detail['district']],
          ['address', detail['address']],
        ] as DetailEntry[],
      },
    ];
  });

  readonly detailLabels: Record<string, string> = {
    title: 'Titre',
    artist: 'Artiste',
    year: 'Année',
    district: 'Quartier',
    address: 'Adresse',
    themes: 'Thèmes',
    technique: 'Technique',
    support: 'Support',
    status: 'Statut',
    dimensions: 'Dimensions',
    covered: 'Recouvert',

    mitoyennete: 'Mitoyenneté',
    levels: 'Niveaux',
    travees: 'Travées',
    porte_position: 'Porte',
    facade_material: 'Façade',
    substructure_material: 'Soubassement',
    encadrement_material: 'Encadrements',
    volets_type: 'Volets',
    decorations: 'Décorations',
    oculi: 'Oculi',
    oculi_shape: 'Forme des oculi',
    extension: 'Extension',
    extension_type: 'Type d’extension',
    extension_material: 'Matériau d’extension',
    notes: 'Notes',
  };

  isBadgeField(key: string): boolean {
    return [
      'levels',
      'mitoyennete',
      'oculi',
      'extension',
      'technique',
      'support',
      'year',
      'covered',
      'themes',
    ].includes(key);
  }

  filterEntries(entries: DetailEntry[]): DetailEntry[] {
    return entries.filter(([, value]) => {
      return value !== null && value !== undefined && String(value).trim() !== '';
    });
  }

  getDetailLabel(key: string): string {
    return this.detailLabels[key] ?? key;
  }

  onImageError(): void {
    console.warn('❌ Image manquante pour:', this.point()?.id);
  }

  close(): void {
    this.closed.emit();
  }
}
