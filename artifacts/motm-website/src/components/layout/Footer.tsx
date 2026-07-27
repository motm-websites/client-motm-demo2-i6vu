import React from 'react';
import { Link } from 'wouter';
import { COMPANY } from '@/data/company';
import { Button } from '@/components/ui/button';
import { usePopupForm } from '@/context/PopupFormContext';

export function Footer() {
  const { openPopup } = usePopupForm();
  
  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] relative overflow-hidden blueprint-grid">
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] to-transparent pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Col 1 */}
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-1.5 shrink-0">
              <span className="font-heading font-bold text-2xl tracking-tight text-white flex items-center">
                MOTM
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] ml-0.5 mb-2 block" />
              </span>
            </Link>
            <p className="text-[var(--text-secondary)] font-medium max-w-xs">
              {COMPANY.tagline}
            </p>
            <div className="flex items-center gap-4">
              {['LinkedIn', 'Twitter', 'Email'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)] transition-colors">
                  <span className="sr-only">{social}</span>
                  {social === 'Email' ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  ) : social === 'LinkedIn' ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-4">
              {['Services', 'Industries', 'Projects', 'Insights', 'About', 'Contact'].map(link => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase()}`} className="text-[var(--text-secondary)] hover:text-white transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-6 uppercase tracking-wider text-sm">Capabilities</h4>
            <ul className="space-y-4">
              {['Account-Based Marketing', 'Omnichannel Outreach', 'Lead Generation', 'Sales Strategy', 'Pipeline Tracking'].map(item => (
                <li key={item}>
                  <Link href="/services" className="text-[var(--text-secondary)] hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-6 uppercase tracking-wider text-sm">Get in Touch</h4>
            <address className="text-[var(--text-secondary)] not-italic mb-6">
              {COMPANY.contact.address}
            </address>
            <Button variant="outline" className="w-full" onClick={() => openPopup()}>
              Need to do Business with us
            </Button>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-[var(--border-subtle)] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} MOTM Technologies. All rights reserved.</p>
          <p>B2B Growth Partner for Industrial & Engineering Companies</p>
        </div>
      </div>
    </footer>
  );
}
