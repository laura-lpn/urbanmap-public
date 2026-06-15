export type MapPointKind = 'house' | 'graffiti';

export interface MapPoint {
  id: string;
  kind: MapPointKind;
  title: string;
  subtitle?: string;
  lat: number;
  lng: number;
  district?: string;
  image?: string;
  source: unknown;
}
