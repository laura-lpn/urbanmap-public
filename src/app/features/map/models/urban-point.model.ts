export type UrbanPointKind = 'house' | 'graffiti';

export interface UrbanPoint {
  id: string;
  kind: UrbanPointKind;

  map: {
    title: string;
    lat: number;
    lng: number;
    district?: string;
    image?: string;
  };

  filters: Record<string, string | number | boolean | null | undefined>;

  detail: Record<string, string | number | boolean | null | undefined>;
}
