import { Component, inject, OnInit } from '@angular/core';
import { CONTACT_INFO } from '../../core/data/site.data';
import { BranchLocation } from '../../core/models/site.models';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { ContactSectionComponent } from '../../shared/components/contact-section/contact-section.component';
import { MultiLocationMapComponent } from '../../shared/components/multi-location-map/multi-location-map.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [BreadcrumbComponent, ContactSectionComponent, MultiLocationMapComponent],
  styleUrl: '../_inner-page.scss',
  template: `
    <section class="page-hero">
      <div class="container">
        <app-breadcrumb [items]="[{ label: 'Contact Us' }]" />
        <span class="hero-badge">Multi-Branch Presence</span>
        <h1>Contact Aircom Technologies</h1>
        <p>Headquartered in Hyderabad with strategic regional offices in Bangalore and Mumbai, serving clients across India and globally.</p>
      </div>
    </section>

    <!-- Branch Offices Section -->
    <section class="page-section" style="padding-top:48px;padding-bottom:32px;">
      <div class="container">
        <div class="section-header" style="text-align:center;margin-bottom:36px;">
          <span style="display:inline-block;padding:4px 14px;border-radius:20px;background:#EBF5FF;color:#2457A7;font-weight:700;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">
            Our Locations
          </span>
          <h2 style="font-size:2.2rem;color:#0D1B3E;margin-bottom:12px;">Our Branch Offices &amp; Facilities</h2>
          <p style="color:#64748B;max-width:680px;margin:0 auto;">
            Visit our corporate headquarters or regional branch offices. Click any location card to view its interactive Google Map and directions.
          </p>
        </div>

        <div class="card-grid-3">
          @for (loc of branches; track loc.id) {
            <div
              class="feature-box"
              [style.borderColor]="selectedBranch?.id === loc.id ? '#0BA8EA' : '#E2E8F0'"
              [style.boxShadow]="selectedBranch?.id === loc.id ? '0 12px 30px rgba(11,168,234,0.18)' : '0 4px 12px rgba(13,27,62,0.06)'"
              style="padding:28px 24px;border-radius:18px;border-width:2px;border-style:solid;background:#FFFFFF;transition:all 0.25s ease;display:flex;flex-direction:column;cursor:pointer;"
              (click)="selectBranch(loc)"
            >
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:14px;">
                <div style="width:44px;height:44px;border-radius:12px;background:#F0F7FF;color:#2457A7;display:flex;align-items:center;justify-content:center;font-size:1.3rem;">
                  🏢
                </div>
                @if (loc.isHeadquarters) {
                  <span style="background:linear-gradient(135deg, #F59E0B, #D97706);color:#FFFFFF;padding:4px 10px;border-radius:12px;font-size:0.72rem;font-weight:700;letter-spacing:0.04em;">
                    HEADQUARTERS
                  </span>
                } @else {
                  <span style="background:#EBF5FF;color:#2457A7;padding:4px 10px;border-radius:12px;font-size:0.72rem;font-weight:700;">
                    REGIONAL BRANCH
                  </span>
                }
              </div>

              <h3 style="font-size:1.25rem;color:#0D1B3E;margin-bottom:8px;">{{ loc.name }}</h3>
              
              <div style="margin-bottom:12px;display:flex;gap:8px;color:#475569;font-size:0.9rem;line-height:1.5;">
                <span style="font-size:1.1rem;flex-shrink:0;">📍</span>
                <span>{{ loc.address }}</span>
              </div>

              <div style="margin-top:auto;padding-top:14px;border-top:1px solid #F1F5F9;display:flex;flex-direction:column;gap:8px;font-size:0.88rem;">
                <a [href]="'tel:' + loc.phone" style="display:inline-flex;align-items:center;gap:8px;color:#2457A7;text-decoration:none;font-weight:600;" (click)="$event.stopPropagation()">
                  <span>📞</span>
                  <span>{{ loc.phone }}</span>
                </a>
                <a [href]="'mailto:' + loc.email" style="display:inline-flex;align-items:center;gap:8px;color:#64748B;text-decoration:none;" (click)="$event.stopPropagation()">
                  <span>✉️</span>
                  <span>{{ loc.email }}</span>
                </a>
                <div style="display:inline-flex;align-items:center;gap:8px;color:#64748B;font-size:0.82rem;">
                  <span>⏰</span>
                  <span>{{ loc.workingHours }}</span>
                </div>
              </div>

              <button
                type="button"
                style="margin-top:16px;width:100%;padding:8px 0;border-radius:10px;font-size:0.82rem;font-weight:700;cursor:pointer;border:none;font-family:inherit;transition:all 0.2s;"
                [style.background]="selectedBranch?.id === loc.id ? '#0BA8EA' : '#F1F5F9'"
                [style.color]="selectedBranch?.id === loc.id ? '#FFFFFF' : '#334155'"
              >
                {{ selectedBranch?.id === loc.id ? '✓ Currently Viewing on Map' : 'Select & View Map →' }}
              </button>
            </div>
          }
        </div>

        <!-- Unified Multi-Location Interactive Map -->
        <div style="margin-top:36px;border-radius:20px;overflow:hidden;border:1px solid #CBD5E1;box-shadow:0 12px 36px rgba(13,27,62,0.08);background:#FFFFFF;">
          <div style="padding:14px 20px;background:#0D1B3E;color:#FFFFFF;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:1.2rem;">📍</span>
              <strong>{{ selectedBranch ? selectedBranch.name : 'All ' + branches.length + ' Aircom Technologies Locations' }}</strong>
              @if (selectedBranch) {
                <span style="color:rgba(255,255,255,0.7);font-size:0.85rem;">— {{ selectedBranch.city }}, {{ selectedBranch.state }}</span>
              }
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              @if (selectedBranch && branches.length > 1) {
                <button
                  type="button"
                  (click)="showAllBranches(contactMapRef)"
                  style="background:rgba(255,255,255,0.14);color:#FFFFFF;border:1px solid rgba(255,255,255,0.25);padding:6px 14px;border-radius:8px;font-size:0.82rem;font-weight:600;cursor:pointer;font-family:inherit;"
                >
                  Show All Locations
                </button>
              }
              @if (directMapLink) {
                <a
                  [href]="directMapLink"
                  target="_blank"
                  rel="noopener noreferrer"
                  style="display:inline-flex;align-items:center;gap:6px;background:#F59E0B;color:#0D1B3E;padding:6px 14px;border-radius:8px;font-size:0.82rem;font-weight:700;text-decoration:none;"
                >
                  Open in Google Maps ↗
                </a>
              }
            </div>
          </div>
          <app-multi-location-map
            #contactMapRef
            [locations]="branches"
            [focusedLocationId]="selectedBranch?.id || null"
            [height]="400"
            (locationSelected)="selectBranch($event)"
          />
        </div>
      </div>
    </section>

    <!-- Main Inquiry & Contact Form -->
    <app-contact-section />
  `
})
export class ContactComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly content = inject(ContentService);

  contact = { ...CONTACT_INFO };
  branches: BranchLocation[] = [];
  selectedBranch: BranchLocation | null = null;
  directMapLink = '';

  ngOnInit(): void {
    if (this.content.currentSettings.contactInfo) {
      this.contact = { ...this.contact, ...this.content.currentSettings.contactInfo };
    }
    this.branches = this.content.currentLocations.filter((b) => b.enabled !== false);
    this.directMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Aircom Technologies, ${this.contact.address}`)}`;

    this.content.locations$.subscribe((locs) => {
      this.branches = locs.filter((b) => b.enabled !== false);
    });

    this.content.settings$.subscribe((st) => {
      if (st.contactInfo) {
        this.contact = { ...this.contact, ...st.contactInfo };
      }
    });

    this.seo.updateSeo({
      title: 'Contact Us | Aircom Technologies Hyderabad, Bangalore & Mumbai',
      description:
        'Contact Aircom Technologies headquarters in Hyderabad or our regional branch offices in Bangalore and Mumbai. Phone: +91 77998 99429 | Email: sales@aircomtech.com',
      path: '/contact'
    });
  }

  selectBranch(branch: BranchLocation): void {
    this.selectedBranch = branch;
    this.directMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`;
  }

  showAllBranches(mapRef: MultiLocationMapComponent): void {
    this.selectedBranch = null;
    this.directMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Aircom Technologies, ${this.contact.address}`)}`;
    mapRef.fitAllLocations();
  }
}

