import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GoogleMapsLoaderService {
  private readonly document = inject(DOCUMENT);

  private loadingPromise?: Promise<void>;

  load(): Promise<void> {
    const win = window as Window & {
      google?: typeof google;
    };

    if (win.google?.maps) {
      return Promise.resolve();
    }

    if (this.loadingPromise) {
      return this.loadingPromise;
    }

    this.loadingPromise = new Promise<void>((resolve, reject) => {
      const existingScript = this.document.getElementById(
        'google-maps-script',
      ) as HTMLScriptElement | null;

      if (existingScript) {
        existingScript.addEventListener('load', () => resolve());
        existingScript.addEventListener('error', () =>
          reject(new Error('Google Maps script failed to load.')),
        );
        return;
      }

      const script = this.document.createElement('script');
      script.id = 'google-maps-script';
      script.src =
        `https://maps.googleapis.com/maps/api/js?key=${environment.googleMapsApiKey}` +
        `&v=weekly&libraries=marker`;
      script.async = true;
      script.defer = true;

      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Google Maps script failed to load.'));

      this.document.head.appendChild(script);
    });

    return this.loadingPromise;
  }
}
