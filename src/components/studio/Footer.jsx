import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import WaveformDivider from './WaveformDivider';

export default function Footer() {
  const { t } = useTranslation();

  const { data: contactRecords = [] } = useQuery({
    queryKey: ['contact-info'],
    queryFn: () => base44.entities.ContactInfo.list()
  });
  const contact = contactRecords[0];

  const studioName = contact?.studio_name || 'CAMPUS.PRODUCTION';
  const nameParts = studioName.includes('.') ? studioName.split('.') : null;
  const email = contact?.email || 'info@sonic-arch.studio';
  const phone = contact?.phone || '+49 123 456 789';
  const street = contact?.address_street || 'Musterstraße 42';
  const city = contact?.address_city || '10115 Berlin';
  const tagline = contact?.tagline || t('footer_tagline');
  const openingHours = contact?.opening_hours || [];
  const mapsLink = contact?.maps_link;
  const mapsEmbed = contact?.maps_embed_url;

  return (
    <footer className="px-6 md:px-10 pb-10">
      <WaveformDivider className="mb-16" />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading font-bold text-lg tracking-tight mb-4">
              {nameParts ?
              <>{nameParts[0]}<span className="text-primary">.</span>{nameParts.slice(1).join('.')}</> :
              studioName
              }
            </h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{tagline}</p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-primary mb-4">{t('footer_nav')}</p>
            <div className="space-y-3">
              <a href="/#services" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">{t('nav_services')}</a>
              <a href="/#studio" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">{t('nav_studio')}</a>
              <a href="/#projects" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">{t('nav_projects')}</a>
              <a href="/#equipment" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Equipment</a>
              <Link to="/booking" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">{t('nav_book')}</Link>
              <Link to="/datenschutz" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Datenschutz</Link>
              <Link to="/impressum" className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Impressum</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-primary mb-4">{t('footer_contact')}</p>
            <div className="space-y-3 font-mono text-sm text-muted-foreground">
              <a href={`mailto:${email}`} className="block hover:text-primary transition-colors">{email}</a>
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="block hover:text-primary transition-colors">{phone}</a>
              {mapsLink ?
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="block hover:text-primary transition-colors">
                  {street}<br />{city}
                </a> :

              <p>{street}<br />{city}</p>
              }
              {openingHours.length > 0 &&
              <div className="pt-2 space-y-1 border-t border-border/50">
                  {openingHours.map((line, i) =>
                <p key={i} className="text-xs">{line}</p>
                )}
                </div>
              }
            </div>
          </div>
        </div>

        {/* Map */}
        



        

        <div className="mt-10 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} {studioName} — {t('footer_rights')}
          </p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
            <span className="font-mono text-xs text-muted-foreground">{t('footer_active')}</span>
          </div>
        </div>
      </div>
    </footer>);

}