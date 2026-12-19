'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import styles from './Navbar.module.css';
import LanguageSelector from './LanguageSelector';
import { useSiteContent } from '@/lib/ContentContext';

const MAX_VISIBLE_LINKS = 6;

export default function Navbar() {
  const { content } = useSiteContent();
  const { config, navbar } = content;
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const normalizedLinks = navbar.links.map((link) => {
    const lower = link.label.trim().toLowerCase();
    if (lower === 'fotos e vídeos' || lower === 'fotos e videos') {
      return { ...link, label: 'Galeria ABN' };
    }
    return link;
  });

  const primaryLinks = normalizedLinks.slice(0, MAX_VISIBLE_LINKS);
  const extraLinks = normalizedLinks.slice(MAX_VISIBLE_LINKS);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={styles.headerWrapper}>
        <div className={styles.topBar}>
          <div className={styles.topBarInner}>
            <div className={styles.topContact}>
              <a href={`tel:+${config.whatsappNumber}`}>{config.whatsappDisplay}</a>
              <span>·</span>
              <a href={`mailto:${config.email}`}>{config.email}</a>
              <span>·</span>
              <span>{navbar.topLocation}</span>
            </div>

            <div className={styles.socialLinks} aria-label="Redes Sociais">
              <a href={config.facebookUrl} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href={config.linkedinUrl} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href={config.youtubeUrl} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="YouTube">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${config.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="WhatsApp"
              >
                <MessageCircle size={14} />
              </a>
            </div>
          </div>
        </div>

        <nav className={styles.navbar}>
          <div className={styles.container}>
            <a href="#inicio" className={styles.logo} onClick={closeMenu}>
              <img src="/abn-logo.png" alt="ABN Logo" className={styles.logoImg} />
              <div className={styles.brandText}>
                <span className={styles.abn}>ABN</span>
                <span className={styles.network}>AfroBiz Network</span>
              </div>
            </a>

            <div className={styles.links}>
              {primaryLinks.map((link) => (
                <a key={link.href + link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
              {extraLinks.length > 0 && (
                <div className={styles.moreWrapper} ref={moreRef}>
                  <button
                    type="button"
                    className={styles.moreBtn}
                    onClick={() => setMoreOpen((prev) => !prev)}
                    aria-expanded={moreOpen}
                    aria-haspopup="menu"
                  >
                    <span>Mais</span>
                    <ChevronDown
                      size={14}
                      style={{
                        transform: moreOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {moreOpen && (
                    <div className={styles.moreDropdown} role="menu">
                      {extraLinks.map((link) => (
                        <a
                          key={`more-${link.href}-${link.label}`}
                          href={link.href}
                          role="menuitem"
                          onClick={() => setMoreOpen(false)}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className={styles.actions}>
              <LanguageSelector />
              <a href="#contacto" className={styles.btnContact}>
                {navbar.contactLabel}
              </a>
            </div>

            <button
              className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </header>

      <div className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`} onClick={closeMenu} />

      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        <div>
          <div className={styles.drawerHeader}>
            <a href="#inicio" className={styles.logo} onClick={closeMenu}>
              <img src="/abn-logo.png" alt="ABN Logo" className={styles.logoImg} />
              <span className={styles.abn}>ABN</span>
            </a>
            <button className={styles.closeBtn} onClick={closeMenu} aria-label="Fechar menu">
              ✕
            </button>
          </div>

          <nav className={styles.drawerNav}>
            <a href="#inicio" onClick={closeMenu}>Início</a>
            {normalizedLinks.map((link) => (
              <a key={`drawer-${link.href}-${link.label}`} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a href="#equipa" onClick={closeMenu}>Equipa</a>
            <a href="#representacoes" onClick={closeMenu}>Representações (5 Países)</a>
            <a href="#faq" onClick={closeMenu}>Perguntas Frequentes</a>
          </nav>
        </div>

        <div className={styles.drawerActions}>
          <LanguageSelector />
          <a href="#contacto" className={styles.drawerLogin} onClick={closeMenu}>
            {navbar.contactLabel}
          </a>
        </div>
      </div>
    </>
  );
}
