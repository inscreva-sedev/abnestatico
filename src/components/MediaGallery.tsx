'use client';

import styles from './MediaGallery.module.css';

const MEDIA_ITEMS = [
  {
    id: 'mg-1',
    tag: 'Na prática · 01',
    screenTitle: 'Academia ABN · Tabelas dinâmicas',
    pill: 'Academia ABN · aula online com certificado',
    caption: 'Academia ABN · aula online com certificado',
    fill: '78%',
  },
  {
    id: 'mg-2',
    tag: 'Na prática · 02',
    screenTitle: 'Painéis em Power BI · Vendas & MEAL',
    pill: 'Indicadores, filtros e decisões em tempo real',
    caption: 'Painéis em Power BI para decisões de venda',
    fill: '88%',
  },
  {
    id: 'mg-3',
    tag: 'Na prática · 03',
    screenTitle: 'Marca, website e redes sociais',
    pill: 'Presença digital profissional para PMEs',
    caption: 'Marca, website e redes sociais',
    fill: '92%',
  },
];

export default function MediaGallery() {
  return (
    <section className={styles.section} id="fotos-videos">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>FOTOS E VÍDEOS</p>
            <h2 className={styles.title}>A ABN em imagens</h2>
          </div>

          <a href="#video-institucional" className={styles.ytBtn}>
            Ver apresentação ABN
          </a>
        </div>

        <div className={styles.grid}>
          {MEDIA_ITEMS.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.mockupFrame}>
                <div className={styles.mockupTop}>
                  <span className={styles.mockupTag}>{item.tag}</span>
                  <span>ABN Studio</span>
                </div>

                <div className={styles.mockupScreen}>
                  <p className={styles.mockupTitle}>{item.screenTitle}</p>
                  <div className={styles.mockupBar}>
                    <div className={styles.mockupBarFill} style={{ width: item.fill }} />
                  </div>
                </div>

                <span className={styles.mockupFooterPill}>{item.pill}</span>
              </div>

              <p className={styles.caption}>{item.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
