import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  effect,
  inject,
  input,
  output,
  signal
} from '@angular/core';
import * as L from 'leaflet';
import { BranchLocation } from '../../../core/models/site.models';

interface Coords {
  lat: number;
  lng: number;
}

const GEO_CACHE_KEY = 'aircom_geo_cache_v1';

const KNOWN_CITY_COORDS: Record<string, Coords> = {
  hyderabad: { lat: 17.4828, lng: 78.5326 },
  bangalore: { lat: 12.9746, lng: 77.6094 },
  bengaluru: { lat: 12.9746, lng: 77.6094 },
  mumbai: { lat: 19.1246, lng: 72.9277 },
  selangor: { lat: 3.0738, lng: 101.5183 },
  'kuala lumpur': { lat: 3.139, lng: 101.6869 },
  malaysia: { lat: 3.0738, lng: 101.5183 },
  mwanza: { lat: -2.5164, lng: 32.9175 },
  tanzania: { lat: -2.5164, lng: 32.9175 },
  'dar es salaam': { lat: -6.7924, lng: 39.2083 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  delhi: { lat: 28.6139, lng: 77.209 },
  pune: { lat: 18.5204, lng: 73.8567 },
  dubai: { lat: 25.2048, lng: 55.2708 }
};

@Component({
  selector: 'app-multi-location-map',
  standalone: true,
  template: `
    <div class="multi-map-wrap" [style.height.px]="height()">
      <div #mapContainer class="multi-map-canvas"></div>

      @if (locations().length > 1 && isZoomedToSingle()) {
        <button
          type="button"
          class="show-all-btn"
          (click)="fitAllLocations()"
          title="Show all branch locations on map"
        >
          🌐 Show All {{ locations().length }} Locations
        </button>
      }
    </div>
  `,
  styles: [`
    .multi-map-wrap {
      position: relative;
      width: 100%;
      background: #E2E8F0;
      overflow: hidden;
    }

    .multi-map-canvas {
      width: 100%;
      height: 100%;
      z-index: 1;
    }

    .show-all-btn {
      position: absolute;
      top: 12px;
      right: 12px;
      z-index: 500;
      background: #0D1B3E;
      color: #FFFFFF;
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 20px;
      padding: 6px 14px;
      font-size: 0.78rem;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(13, 27, 62, 0.28);
      transition: background 0.2s ease, transform 0.2s ease;
    }

    .show-all-btn:hover {
      background: #0BA8EA;
      transform: translateY(-1px);
    }

    :host ::ng-deep .aircom-pin-tooltip {
      background: #0D1B3E;
      color: #FFFFFF;
      border: 1px solid rgba(11, 168, 234, 0.7);
      border-radius: 12px;
      padding: 2px 8px;
      font-size: 0.72rem;
      font-weight: 700;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
    }

    :host ::ng-deep .aircom-pin-tooltip::before {
      border-top-color: #0D1B3E;
    }

    :host ::ng-deep .leaflet-popup-content-wrapper {
      border-radius: 12px;
      box-shadow: 0 10px 28px rgba(13, 27, 62, 0.2);
    }

    :host ::ng-deep .leaflet-popup-content {
      margin: 12px 14px;
      font-family: 'Inter', sans-serif;
    }
  `]
})
export class MultiLocationMapComponent implements AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  readonly locations = input<BranchLocation[]>([]);
  readonly focusedLocationId = input<string | null>(null);
  readonly height = input<number>(280);
  readonly locationSelected = output<BranchLocation>();

  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;

  readonly isZoomedToSingle = signal(false);

  private map: L.Map | null = null;
  private markerLayer: L.FeatureGroup | null = null;
  private markerById = new Map<string, L.Marker>();
  private renderToken = 0;

  constructor() {
    effect(() => {
      const locs = this.locations();
      if (this.map) {
        void this.renderMarkers(locs);
      }
    });

    effect(() => {
      const focusId = this.focusedLocationId();
      if (this.map && focusId) {
        this.focusBranch(focusId);
      }
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.map = L.map(this.mapContainer.nativeElement, {
      center: [17.4828, 78.5326],
      zoom: 4,
      scrollWheelZoom: false,
      attributionControl: true
    });

    L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      subdomains: ['0', '1', '2', '3'],
      maxZoom: 20,
      attribution: '&copy; Google Maps'
    }).addTo(this.map);

    this.markerLayer = L.featureGroup().addTo(this.map);

    const initialLocs = this.locations();
    if (initialLocs.length > 0) {
      void this.renderMarkers(initialLocs);
    }
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  }

  fitAllLocations(): void {
    if (!this.map || !this.markerLayer) return;
    const layers = this.markerLayer.getLayers();
    if (layers.length === 0) return;

    this.map.closePopup();
    if (layers.length === 1) {
      const marker = layers[0] as L.Marker;
      this.map.setView(marker.getLatLng(), 14, { animate: true });
    } else {
      this.map.fitBounds(this.markerLayer.getBounds(), {
        padding: [45, 45],
        maxZoom: 13,
        animate: true
      });
    }
    this.isZoomedToSingle.set(false);
  }

  private focusBranch(branchId: string): void {
    if (!this.map) return;
    const marker = this.markerById.get(branchId);
    if (!marker) return;

    this.map.setView(marker.getLatLng(), 14, { animate: true });
    marker.openPopup();
    this.isZoomedToSingle.set(true);
  }

  private async renderMarkers(locs: BranchLocation[]): Promise<void> {
    if (!this.map || !this.markerLayer) return;

    const token = ++this.renderToken;
    this.markerLayer.clearLayers();
    this.markerById.clear();

    const enabledLocs = locs.filter((b) => b.enabled !== false);
    if (enabledLocs.length === 0) return;

    const resolved = await Promise.all(
      enabledLocs.map(async (loc) => ({
        loc,
        coords: await this.resolveCoordinates(loc)
      }))
    );

    if (token !== this.renderToken || !this.map || !this.markerLayer) return;

    for (const { loc, coords } of resolved) {
      if (!coords) continue;

      const marker = L.marker([coords.lat, coords.lng], {
        icon: this.createPinIcon(Boolean(loc.isHeadquarters))
      });

      const label = loc.city || loc.name;
      marker.bindTooltip(label, {
        permanent: enabledLocs.length > 1,
        direction: 'top',
        offset: [0, -34],
        className: 'aircom-pin-tooltip'
      });

      const mapsQuery = encodeURIComponent(
        `${loc.name}, ${loc.address || [loc.city, loc.state, loc.country].filter(Boolean).join(', ')}`
      );
      const directUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

      const badge = loc.isHeadquarters
        ? `<span style="display:inline-block;background:#F59E0B;color:#0D1B3E;font-size:10px;font-weight:700;padding:2px 7px;border-radius:10px;margin-bottom:4px;">HEADQUARTERS</span><br/>`
        : '';

      const popupHtml = `
        <div style="min-width:210px;max-width:260px;color:#0F172A;line-height:1.45;">
          ${badge}
          <strong style="font-size:13.5px;color:#0D1B3E;">${this.escapeHtml(loc.name)}</strong>
          <div style="font-size:12px;color:#475569;margin-top:4px;">📍 ${this.escapeHtml(loc.address)}</div>
          ${loc.phone ? `<div style="font-size:12px;color:#2457A7;margin-top:4px;font-weight:600;">📞 ${this.escapeHtml(loc.phone)}</div>` : ''}
          ${loc.workingHours ? `<div style="font-size:11.5px;color:#64748B;margin-top:3px;">⏰ ${this.escapeHtml(loc.workingHours)}</div>` : ''}
          <a href="${directUrl}" target="_blank" rel="noopener noreferrer"
             style="display:inline-block;margin-top:8px;font-size:11.5px;font-weight:700;color:#0BA8EA;text-decoration:none;">
            Open in Google Maps ↗
          </a>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        this.locationSelected.emit(loc);
        this.isZoomedToSingle.set(true);
      });

      marker.addTo(this.markerLayer);
      this.markerById.set(loc.id, marker);
    }

    const focusId = this.focusedLocationId();
    if (focusId && this.markerById.has(focusId)) {
      this.focusBranch(focusId);
    } else {
      this.fitAllLocations();
    }
  }

  private createPinIcon(isHq: boolean): L.DivIcon {
    const fill = isHq ? '#EA4335' : '#0BA8EA';
    const svg = `
      <svg width="30" height="40" viewBox="0 0 30 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 0C6.716 0 0 6.716 0 15C0 25.5 15 40 15 40C15 40 30 25.5 30 15C30 6.716 23.284 0 15 0Z" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="15" cy="14" r="5.5" fill="#FFFFFF"/>
      </svg>
    `;
    return L.divIcon({
      html: svg,
      className: 'aircom-custom-pin',
      iconSize: [30, 40],
      iconAnchor: [15, 40],
      popupAnchor: [0, -36]
    });
  }

  private async resolveCoordinates(loc: BranchLocation): Promise<Coords | null> {
    if (
      typeof loc.lat === 'number' &&
      typeof loc.lng === 'number' &&
      !Number.isNaN(loc.lat) &&
      !Number.isNaN(loc.lng)
    ) {
      return { lat: loc.lat, lng: loc.lng };
    }

    const fromUrl = this.extractCoordsFromUrl(loc.mapEmbedUrl);
    if (fromUrl) return fromUrl;

    const queries = [
      loc.address,
      [loc.city, loc.state, loc.country].filter(Boolean).join(', '),
      [loc.name, loc.city, loc.country].filter(Boolean).join(', ')
    ].filter((q) => q && q.trim().length > 0);

    const cache = this.readGeoCache();
    for (const q of queries) {
      const key = q.trim().toLowerCase();
      if (cache[key]) return cache[key];
    }

    for (const q of queries) {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`,
          { headers: { Accept: 'application/json' } }
        );
        if (res.ok) {
          const data = (await res.json()) as Array<{ lat: string; lon: string }>;
          if (data.length > 0) {
            const coords = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
            if (!Number.isNaN(coords.lat) && !Number.isNaN(coords.lng)) {
              this.writeGeoCache(q.trim().toLowerCase(), coords);
              return coords;
            }
          }
        }
      } catch {
        // Continue to next query or known fallback
      }
    }

    const haystack = `${loc.city} ${loc.state} ${loc.country} ${loc.address} ${loc.name}`.toLowerCase();
    for (const [keyword, coords] of Object.entries(KNOWN_CITY_COORDS)) {
      if (haystack.includes(keyword)) {
        return coords;
      }
    }

    return null;
  }

  private extractCoordsFromUrl(url?: string): Coords | null {
    if (!url) return null;
    const patterns = [
      /@(-?\d+\.\d+),(-?\d+\.\d+)/,
      /[?&](?:q|ll|center)=(-?\d+\.\d+),(-?\d+\.\d+)/,
      /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/
    ];
    for (const re of patterns) {
      const m = url.match(re);
      if (m) {
        const lat = parseFloat(m[1]);
        const lng = parseFloat(m[2]);
        if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
          return { lat, lng };
        }
      }
    }
    return null;
  }

  private readGeoCache(): Record<string, Coords> {
    try {
      const raw = localStorage.getItem(GEO_CACHE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private writeGeoCache(key: string, coords: Coords): void {
    try {
      const cache = this.readGeoCache();
      cache[key] = coords;
      localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(cache));
    } catch {
      // Ignore storage quota errors
    }
  }

  private escapeHtml(val: string): string {
    return (val || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
