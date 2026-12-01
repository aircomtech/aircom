import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_INFO, SERVICES_DATA } from '../../core/data/site.data';
import { BranchLocation } from '../../core/models/site.models';
import { ContentService } from '../../core/services/content.service';
import { DialogLauncherService } from '../../core/services/dialog-launcher.service';
import { AircomLogoComponent } from '../../shared/components/aircom-logo/aircom-logo.component';
import { MultiLocationMapComponent } from '../../shared/components/multi-location-map/multi-location-map.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, AircomLogoComponent, MultiLocationMapComponent],
  styleUrl: './footer.component.scss',
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <!-- Column 1: Logo & Tagline -->
          <div class="footer-col brand-col">
            <a routerLink="/" aria-label="Aircom Technologies Home">
              <app-aircom-logo variant="dark" [height]="76" />
            </a>
            <p class="footer-about">
              {{ footerTagline }}
            </p>
            <button type="button" class="newsletter-trigger" (click)="dialogs.openNewsletter()">
              Subscribe to Updates →
            </button>
          </div>

          <!-- Column 2: Quick Links -->
          <div class="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a routerLink="/">Home</a></li>
              <li><a routerLink="/about">About Us</a></li>
              <li><a routerLink="/services">Services</a></li>
              <li><a routerLink="/products">Products</a></li>
              <li><a routerLink="/industries">Industries</a></li>
              <li><a routerLink="/partners">Partners</a></li>
              <li><a routerLink="/articles">Articles</a></li>
              <li><a routerLink="/careers">Careers</a></li>
              <li><a [href]="crmUrl" target="_blank" rel="noopener noreferrer">Support (CRM) ↗</a></li>
              <li><a routerLink="/contact">Contact Us</a></li>
            </ul>
          </div>

          <!-- Column 3: Our Services -->
          <div class="footer-col">
            <h3>Our Services</h3>
            <ul>
              @for (s of featuredServices; track s.slug) {
                <li><a [routerLink]="['/services', s.slug]">{{ s.shortTitle }}</a></li>
              }
            </ul>
          </div>

          <!-- Column 4: Contact Details -->
          <div class="footer-col">
            <h3>Contact Us</h3>
            <ul class="contact-list">
              <li>
                <span class="c-icon">📞</span>
                <a [href]="contact.phoneHref || 'tel:' + contact.phone">{{ contact.phone }}</a>
              </li>
              <li>
                <span class="c-icon">✉️</span>
                <a [href]="'mailto:' + (contact.salesEmail || 'sales@aircomtech.com').trim() + '?subject=Sales%20Inquiry%20-%20Aircom%20Technologies'">{{ contact.salesEmail }}</a>
              </li>
              <li>
                <span class="c-icon">✉️</span>
                <a [href]="'mailto:' + (contact.infoEmail || 'info@aircomtech.com').trim() + '?subject=General%20Inquiry%20-%20Aircom%20Technologies'">{{ contact.infoEmail }}</a>
              </li>
              <li>
                <span class="c-icon">📍</span>
                <span>{{ contact.address.startsWith('Aircom Technologies') ? contact.address : 'Aircom Technologies — ' + contact.address }}</span>
              </li>
            </ul>
          </div>

          <!-- Column 5: Social Media -->
          <div class="footer-col">
            <h3>Follow Us</h3>
            <div class="social-row">
              <a [href]="contact.socials[0].url" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="soc-btn li">in</a>
              <a [href]="contact.socials[1].url" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="soc-btn yt">▶</a>
              <a [href]="contact.socials[2].url" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="soc-btn fb">f</a>
              <a [href]="contact.socials[3].url" target="_blank" rel="noopener noreferrer" aria-label="X" class="soc-btn x">𝕏</a>
              <a [href]="contact.socials[4].url" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="soc-btn ig">◎</a>
            </div>
            <button type="button" class="wa-footer-pill" (click)="dialogs.openWhatsapp()">
              Chat on WhatsApp
            </button>
          </div>
        </div>

        <!-- Unified Multi-Location Interactive Map -->
        <div class="footer-map-section">
          <div class="footer-map-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="color:#0BA8EA;font-weight:700;font-size:0.9rem;">📍 Our Presence:</span>
              <span style="color:rgba(255,255,255,0.85);font-size:0.85rem;">
                {{ selectedBranch ? selectedBranch.name : 'All ' + branches.length + ' Locations' }}
              </span>
            </div>
            <div class="branch-pills" style="display:flex;gap:8px;flex-wrap:wrap;">
              @if (branches.length > 1) {
                <button
                  type="button"
                  [style.background]="!selectedBranch ? '#0BA8EA' : 'rgba(255,255,255,0.1)'"
                  [style.color]="!selectedBranch ? '#FFFFFF' : 'rgba(255,255,255,0.8)'"
                  style="border:1px solid rgba(255,255,255,0.2);padding:4px 12px;border-radius:20px;font-size:0.75rem;cursor:pointer;font-weight:600;font-family:inherit;"
                  (click)="showAllBranches(mapRef)"
                >
                  All ({{ branches.length }})
                </button>
              }
              @for (b of branches; track b.id) {
                <button
                  type="button"
                  [style.background]="selectedBranch?.id === b.id ? '#0BA8EA' : 'rgba(255,255,255,0.1)'"
                  [style.color]="selectedBranch?.id === b.id ? '#FFFFFF' : 'rgba(255,255,255,0.8)'"
                  style="border:1px solid rgba(255,255,255,0.2);padding:4px 12px;border-radius:20px;font-size:0.75rem;cursor:pointer;font-weight:600;font-family:inherit;"
                  (click)="selectBranch(b)"
                >
                  {{ b.city || b.name }}
                </button>
              }
            </div>
          </div>
          <div class="footer-map-frame">
            <app-multi-location-map
              #mapRef
              [locations]="branches"
              [focusedLocationId]="selectedBranch?.id || null"
              [height]="260"
              (locationSelected)="selectedBranch = $event"
            />
          </div>
        </div>

        <div class="footer-bottom">
          <p>{{ copyrightText }}</p>
          <div class="legal-links">
            <a routerLink="/privacy-policy">Privacy Policy</a>
            <span>|</span>
            <a routerLink="/terms">Terms &amp; Conditions</a>
            <span>|</span>
            <a routerLink="/sitemap">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent implements OnInit {
  private readonly content = inject(ContentService);
  readonly dialogs = inject(DialogLauncherService);

  contact = CONTACT_INFO;
  crmUrl = 'https://erp.aircomtech.com/authentication/login';
  branches: BranchLocation[] = [];
  selectedBranch: BranchLocation | null = null;
  featuredServices = SERVICES_DATA.slice(0, 6);
  footerTagline = 'Enterprise ERP, TallyPrime integration, HRMS automation, IT infrastructure, and cloud solutions trusted since 2009.';
  copyrightText = `© ${new Date().getFullYear()} Aircom Technologies. All Rights Reserved.`;

  ngOnInit(): void {
    if (this.content.currentSettings.contactInfo) {
      this.contact = { ...this.contact, ...this.content.currentSettings.contactInfo };
      if (this.content.currentSettings.contactInfo.crmUrl) {
        this.crmUrl = this.content.currentSettings.contactInfo.crmUrl;
      }
    }
    if (this.content.currentSettings.footer?.tagline) {
      this.footerTagline = this.content.currentSettings.footer.tagline;
    }
    if (this.content.currentSettings.footer?.copyrightText) {
      this.copyrightText = this.content.currentSettings.footer.copyrightText;
    }
    this.featuredServices = this.content.currentServices.slice(0, 6);
    this.branches = this.content.currentLocations.filter((b) => b.enabled !== false);

    this.content.locations$.subscribe((locs) => {
      this.branches = locs.filter((b) => b.enabled !== false);
    });

    this.content.settings$.subscribe((st) => {
      if (st.contactInfo) {
        this.contact = { ...this.contact, ...st.contactInfo };
        if (st.contactInfo.crmUrl) this.crmUrl = st.contactInfo.crmUrl;
      }
      if (st.footer?.tagline) this.footerTagline = st.footer.tagline;
      if (st.footer?.copyrightText) this.copyrightText = st.footer.copyrightText;
    });

    this.content.services$.subscribe((svcs) => {
      this.featuredServices = svcs.slice(0, 6);
    });
  }

  selectBranch(branch: BranchLocation): void {
    this.selectedBranch = branch;
  }

  showAllBranches(mapRef: MultiLocationMapComponent): void {
    this.selectedBranch = null;
    mapRef.fitAllLocations();
  }
}

