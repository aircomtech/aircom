import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ABOUT_CONTENT, ABOUT_PILLARS, CONTACT_INFO, HERO_STATS, WHY_CHOOSE_ITEMS } from '../../core/data/site.data';
import { TeamMember } from '../../core/models/site.models';
import { ContentService } from '../../core/services/content.service';
import { DialogLauncherService } from '../../core/services/dialog-launcher.service';
import { SeoService } from '../../core/services/seo.service';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { CtaBannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { TechIconComponent } from '../../shared/components/tech-icon/tech-icon.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent, TechIconComponent, ScrollRevealDirective, CtaBannerComponent],
  styleUrl: '../_inner-page.scss',
  template: `
    <section class="page-hero">
      <div class="container">
        <app-breadcrumb [items]="[{ label: 'About Us' }]" />
        <span class="hero-badge">Established 2009</span>
        <h1>{{ about.heading }}</h1>
        <p>{{ about.description }}</p>
      </div>
    </section>

    <section class="page-section">
      <div class="container">
        <div class="detail-hero-grid">
          <div appScrollReveal="left">
            <div style="border-radius:22px;overflow:hidden;border:4px solid #FFFFFF;outline:1px solid #BFDBFE;box-shadow:0 24px 54px rgba(13,27,62,0.2);">
              <img [src]="about.image" alt="Aircom Technologies corporate glass building" style="width:100%;display:block;" />
            </div>
          </div>
          <div appScrollReveal="right">
            <h2 style="font-size:1.85rem;margin-bottom:14px;">Bridging Enterprise Software &amp; Resilient Infrastructure</h2>
            <p style="color:#334155;margin-bottom:18px;">
              Headquartered at Plot No.12, Simhadri Nagar Colony, Near PBDAV School, Hyderabad, Telangana, Aircom Technologies has spent over 17 years helping growing enterprises across India and global markets modernize operations. Unlike single-discipline vendors, our engineers unite ERPNext, TallyPrime accounting sync, HRMS &amp; biometric hardware, CRM workflows, and cloud/on-premise IT infrastructure under one accountable roof.
            </p>
            <div class="card-grid-2">
              @for (stat of stats; track stat.label; let idx = $index) {
                <button
                  type="button"
                  class="feature-box"
                  style="padding:16px;text-align:left;cursor:pointer;font-family:inherit;display:flex;align-items:center;justify-content:space-between;gap:10px;"
                  (click)="openWhy(whyItems[idx] || whyItems[0])"
                >
                  <div>
                    <strong style="display:block;font-size:1.15rem;color:#102A63;">{{ stat.value }}</strong>
                    <span style="font-size:0.85rem;color:#2457A7;font-weight:600;">{{ stat.label }}</span>
                  </div>
                  <span style="color:#F59E0B;font-weight:700;" aria-hidden="true">→</span>
                </button>
              }
            </div>
            <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
              <a routerLink="/services" class="btn-orange">Explore Services →</a>
              <button type="button" class="btn-outline-navy" (click)="dialogs.openContact()">Talk to Our Team</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Vision, Mission & Core Values with Animations + Popups -->
    <section class="page-section alt-bg">
      <div class="container">
        <div class="section-header" appScrollReveal="up">
          <div class="eyebrow-row">
            <span class="eyebrow-line"></span>
            <span class="eyebrow-text">Our Foundation</span>
            <span class="eyebrow-line right"></span>
          </div>
          <h2>Vision, Mission &amp; Core Values</h2>
          <p>Click any foundation card below to open its visual overview and commitment breakdown.</p>
        </div>

        <div class="card-grid-3">
          @for (pillar of pillars; track pillar.key) {
            <button
              type="button"
              class="feature-box"
              style="padding:0;overflow:hidden;text-align:left;cursor:pointer;display:flex;flex-direction:column;font-family:inherit;"
              appScrollReveal="up"
              (click)="openPillar(pillar)"
            >
              <img [src]="pillar.image" [alt]="pillar.title" style="width:100%;aspect-ratio:16/9;object-fit:cover;display:block;" />
              <div style="padding:20px;display:flex;flex-direction:column;flex:1;">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                  <app-tech-icon [name]="pillar.icon" [size]="24" [color]="pillar.accent" />
                  <h3 style="margin:0;">{{ pillar.title }}</h3>
                </div>
                <p style="flex:1;margin-bottom:14px;">{{ pillar.summary }}</p>
                <span style="font-size:0.82rem;font-weight:700;color:#F59E0B;">View Visual Details →</span>
              </div>
            </button>
          }
        </div>
      </div>
    </section>

    <!-- Why Businesses Partner With Aircom (Separate Pics + Pictorial Popups) -->
    <section class="page-section">
      <div class="container">
        <div class="section-header" appScrollReveal="up">
          <h2>Why Businesses Partner With Aircom</h2>
          <p>Touch or click any partnership pillar to inspect its detailed visual blueprint and deliverables.</p>
        </div>
        <div class="card-grid-2">
          @for (item of whyItems; track item.title) {
            <button
              type="button"
              class="feature-box"
              style="padding:0;overflow:hidden;text-align:left;cursor:pointer;display:flex;flex-direction:column;font-family:inherit;"
              appScrollReveal="up"
              (click)="openWhy(item)"
            >
              <img [src]="item.image" [alt]="item.title" style="width:100%;aspect-ratio:16/9;object-fit:cover;display:block;" />
              <div style="padding:20px;">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                  <app-tech-icon [name]="item.icon" [size]="24" [color]="item.accent" />
                  <h3 style="margin:0;">{{ item.title }}</h3>
                </div>
                <p style="margin-bottom:10px;">{{ item.description }}</p>
                <span style="font-size:0.82rem;font-weight:700;color:#2457A7;">Open Visual Popup →</span>
              </div>
            </button>
          }
        </div>
      </div>
    </section>

    <!-- Executive Leadership & Management Team -->
    <section class="page-section alt-bg">
      <div class="container">
        <div class="section-header" appScrollReveal="up">
          <div class="eyebrow-row">
            <span class="eyebrow-line"></span>
            <span class="eyebrow-text">Leadership Team</span>
            <span class="eyebrow-line right"></span>
          </div>
          <h2>Executive Management &amp; Technical Leadership</h2>
          <p>Meet the visionary leaders guiding Aircom Technologies' enterprise ERP, Frappe engineering, cloud infrastructure, and client success.</p>
        </div>

        <div class="card-grid-4" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px;">
          @for (member of team; track member.id) {
            <div
              class="feature-box"
              style="padding: 0; overflow: hidden; border-radius: 20px; background: #FFFFFF; border: 1px solid #E2E8F0; box-shadow: 0 4px 20px rgba(13,27,62,0.06); display: flex; flex-direction: column;"
              appScrollReveal="up"
            >
              <div style="position: relative; aspect-ratio: 1; overflow: hidden; background: linear-gradient(135deg, #0D1B3E, #2457A7);">
                <img
                  [src]="member.photo"
                  [alt]="member.name + ' - ' + member.designation"
                  style="width: 100%; height: 100%; object-fit: cover; display: block;"
                  (error)="member.photo = 'assets/images/about-hq.png'"
                />
                <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 12px 16px; background: linear-gradient(to top, rgba(13,27,62,0.92), transparent); color: #FFFFFF;">
                  <span style="display: block; font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: #F59E0B; letter-spacing: 0.05em;">Aircom Management</span>
                </div>
              </div>

              <div style="padding: 20px; display: flex; flex-direction: column; flex: 1;">
                <h3 style="font-size: 1.15rem; color: #0D1B3E; margin: 0 0 6px;">{{ member.name }}</h3>
                <div style="font-size: 0.85rem; color: #2457A7; font-weight: 600; margin-bottom: 12px;">{{ member.designation }}</div>
                <p style="font-size: 0.88rem; color: #64748B; line-height: 1.5; margin: 0 0 16px; flex: 1;">
                  {{ member.bio }}
                </p>

                <div style="padding-top: 14px; border-top: 1px solid #F1F5F9; display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                  <a
                    [href]="member.facebook || contactInfo.socials[2].url"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    [title]="member.name + ' on Facebook'"
                    style="width: 34px; height: 34px; border-radius: 50%; background: #EEF4FF; color: #1877F2; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; transition: transform 0.2s;"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                    </svg>
                  </a>
                  <a
                    [href]="member.youtube || contactInfo.socials[1].url"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    [title]="member.name + ' on YouTube'"
                    style="width: 34px; height: 34px; border-radius: 50%; background: #FEF2F2; color: #FF0000; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; transition: transform 0.2s;"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.57 9.38.57 9.38.57s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.4 3.6-6.4 3.6z"/>
                    </svg>
                  </a>
                  <a
                    [href]="member.instagram || contactInfo.socials[4].url"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    [title]="member.name + ' on Instagram'"
                    style="width: 34px; height: 34px; border-radius: 50%; background: #FDF2F8; color: #E4405F; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; transition: transform 0.2s;"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </a>
                  <a
                    [href]="member.linkedin || contactInfo.socials[0].url"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    [title]="member.name + ' on LinkedIn'"
                    style="width: 34px; height: 34px; border-radius: 50%; background: #EBF5FF; color: #0A66C2; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; transition: transform 0.2s;"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                  </a>
                  <a
                    [href]="'mailto:' + (member.email || contactInfo.infoEmail).trim() + '?subject=Inquiry%20for%20' + encodeURIComponent(member.name)"
                    aria-label="Email"
                    [title]="'Email ' + (member.email || contactInfo.infoEmail)"
                    style="width: 34px; height: 34px; border-radius: 50%; background: #FFF7ED; color: #D97706; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; transition: transform 0.2s;"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect width="20" height="16" x="2" y="4" rx="2"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <app-cta-banner />
  `
})
export class AboutComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly content = inject(ContentService);
  readonly dialogs = inject(DialogLauncherService);
  about: any = { ...ABOUT_CONTENT };
  contactInfo = CONTACT_INFO;
  encodeURIComponent = encodeURIComponent;
  pillars = ABOUT_PILLARS.map((p) => ({ ...p }));
  stats = HERO_STATS;
  whyItems = WHY_CHOOSE_ITEMS.map((w) => ({ ...w }));
  team: TeamMember[] = [];

  ngOnInit(): void {
    this.team = this.content.currentTeam.filter((m) => m.enabled !== false);
    this.content.team$.subscribe((t) => (this.team = t.filter((m) => m.enabled !== false)));
    this.applySettings(this.content.currentSettings);
    this.content.settings$.subscribe((st) => this.applySettings(st));

    this.seo.updateSeo({
      title: 'About Aircom Technologies | Trusted IT & ERP Partner Since 2009',
      description:
        'Founded in 2009, Aircom Technologies delivers ERPNext, TallyPrime integration, HRMS, cloud hosting, and enterprise IT infrastructure solutions.',
      path: '/about'
    });
  }

  private applySettings(st: any): void {
    if (!st) return;
    if (Array.isArray(st.aboutPillars) && st.aboutPillars.length > 0) {
      this.pillars = st.aboutPillars.map((p: any) => ({ ...p }));
    }
    if (st.about) {
      this.about = { ...this.about, ...st.about };
      this.pillars = this.pillars.map((p) => {
        if (p.key === 'vision' && st.about.vision) return { ...p, summary: st.about.vision };
        if (p.key === 'mission' && st.about.mission) return { ...p, summary: st.about.mission };
        return p;
      });
    }
    if (st.hero?.stats?.length) {
      this.stats = st.hero.stats;
    }
    if (st.whyChooseUs?.items?.length) {
      this.whyItems = st.whyChooseUs.items;
    }
  }

  openPillar(pillar: (typeof ABOUT_PILLARS)[number]): void {
    this.dialogs.openShowcase({
      badge: 'Aircom Foundation',
      title: pillar.title,
      subtitle: pillar.subtitle,
      image: pillar.image,
      description: pillar.summary,
      highlights: pillar.highlights,
      details: pillar.details,
      inquiryTitle: `${pillar.title} - Aircom Partnership`
    });
  }

  openWhy(item: (typeof WHY_CHOOSE_ITEMS)[number]): void {
    this.dialogs.openShowcase({
      badge: 'Why Partner With Aircom',
      title: item.title,
      subtitle: item.subtitle,
      image: item.image,
      description: item.description,
      highlights: item.highlights,
      details: item.details,
      inquiryTitle: `${item.title} Inquiry`
    });
  }
}
