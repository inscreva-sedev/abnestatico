'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './Navbar.module.css';
import LanguageSelector from './LanguageSelector';
import 'flag-icons/css/flag-icons.min.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('Moçambique');
  const linksRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScrollability = () => {
    const container = linksRef.current;
    if (!container) return;
    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth);
  };

  useEffect(() => {
    const container = linksRef.current;
    if (!container) return;
    container.addEventListener('scroll', checkScrollability);
    window.addEventListener('resize', checkScrollability);
    return () => {
      container.removeEventListener('scroll', checkScrollability);
      window.removeEventListener('resize', checkScrollability);
    };
  }, []);

  const handleWheel = (e: React.WheelEvent) => {
    if (linksRef.current) {
      e.preventDefault();
      linksRef.current.scrollLeft += e.deltaY;
    }
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const countries = [
    { name: 'Moçambique', currency: 'MZN', flagCode: 'mz' },
    { name: 'Angola', currency: 'AOA', flagCode: 'ao' },
    { name: 'Guiné-Bissau', currency: 'XOF', flagCode: 'gw' },
    { name: 'São Tomé e Príncipe', currency: 'STN', flagCode: 'st' },
    { name: 'Cabo Verde', currency: 'CVE', flagCode: 'cv' },
  ];

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          <a href="#inicio" className={styles.logo} onClick={closeMenu}>
            <img src="/abn-logo.png" alt="ABN Logo" className={styles.logoImg} />
            <div className={styles.brandText}>
              <span className={styles.abn}>ABN</span>
              <span className={styles.network}>AfroBiz Network</span>
            </div>
          </a>

          <div
            ref={linksRef}
            className={`${styles.links} ${canScrollLeft ? styles.canScrollLeft : ''} ${canScrollRight ? styles.canScrollRight : ''}`}
            onWheel={handleWheel}
          >
            <a href="#inicio">Início</a>
            <a href="#missao">Sobre</a>
            <a href="#programas">Programas</a>
            <a href="#marketplace">Serviços</a>
            <a href="#cursos">Academia</a>
            <a href="#especialistas">Especialistas</a>
            <a href="#representacoes">Representações</a>
            <a href="#parceiros">Parceiros</a>
            <a href="#impacto">Impacto</a>
            <a href="#equipa">Equipa</a>
            <a href="#artigos">Notícias</a>
            <a href="#contacto">Contacto</a>
          </div>

          <div className={styles.actions}>
            <div className={styles.countrySelector}>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className={styles.countrySelect}
                aria-label="País de referência"
              >
                {countries.map((country) => (
                  <option key={country.name} value={country.name}>
                    {country.currency}
                  </option>
                ))}
              </select>
              <span className={`fi fi-${countries.find((c) => c.name === selectedCountry)?.flagCode || 'mz'} ${styles.countryFlag}`}></span>
            </div>

            <LanguageSelector />

            <a href="#programas" className={styles.btnClub}>
              Programas ABN
            </a>
            <a href="#contacto" className={styles.btnLogin}>
              Contacto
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

      <div className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`} onClick={closeMenu} />

      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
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
          <a href="#missao" onClick={closeMenu}>Quem Somos &amp; Missão</a>
          <a href="#mensagem-presidente" onClick={closeMenu}>Mensagem do Presidente</a>
          <a href="#programas" onClick={closeMenu}>Programas</a>
          <a href="#marketplace" onClick={closeMenu}>Serviços</a>
          <a href="#oportunidades" onClick={closeMenu}>Oportunidades</a>
          <a href="#eventos" onClick={closeMenu}>Eventos</a>
          <a href="#cursos" onClick={closeMenu}>Academia &amp; Cursos</a>
          <a href="#especialistas" onClick={closeMenu}>Especialistas</a>
          <a href="#representacoes" onClick={closeMenu}>Representações (5 Países)</a>
          <a href="#parceiros" onClick={closeMenu}>Parceiros</a>
          <a href="#impacto" onClick={closeMenu}>Impacto</a>
          <a href="#equipa" onClick={closeMenu}>Equipa</a>
          <a href="#artigos" onClick={closeMenu}>Notícias</a>
          <a href="#contacto" onClick={closeMenu} style={{ fontWeight: 800, color: 'var(--primary)', marginTop: '0.5rem' }}>
            Fale Connosco
          </a>
        </nav>

        <div className={styles.drawerActions}>
          <LanguageSelector />
          <a href="#contacto" className={styles.drawerLogin} onClick={closeMenu}>
            Contacto
          </a>
        </div>
      </div>
    </>
  );
}
