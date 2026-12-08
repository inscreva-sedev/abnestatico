'use client';

import { motion } from 'framer-motion';
import { STATIC_CONFIG } from '@/data/staticData';
import styles from './NewMarkets.module.css';

const STEPS = [
  {
    num: '01',
    title: 'Estudo e entrada no mercado',
    desc: 'Estudamos o país, os clientes e as regras antes de entrar, e ajudamos a legalizar a operação.',
  },
  {
    num: '02',
    title: 'Missões, feiras e B2B',
    desc: 'Missões empresariais, intercâmbio e encontros com compradores e parceiros locais.',
  },
  {
    num: '03',
    title: 'Representante no terreno',
    desc: 'Um representante nacional da ABN abre contactos e acompanha o seu negócio em cada país.',
  },
  {
    num: '04',
    title: 'Investidores internacionais',
    desc: 'Preparação para investimento e ligação a capital e financiadores de fora.',
  },
];

export default function NewMarkets() {
  const whatsappUrl = `https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Olá ABN! Tenho interesse em expandir o meu negócio e vender noutros países através da rede ABN.'
  )}`;

  return (
    <section id="novos-mercados" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.topRow}>
          <div className={styles.headerText}>
            <span className={styles.eyebrow}>NOVOS MERCADOS</span>
            <h2 className={styles.title}>Venda noutros países com quem já lá está</h2>
            <p className={styles.subtitle}>
              A ABN liga empreendedores africanos e afrodescendentes a clientes, parceiros e investidores fora do seu país.
              Temos representantes em cinco países e o Business Leaders Connect já juntou participantes de Moçambique,
              Angola, Cabo Verde, Guiné-Bissau, São Tomé e Príncipe e Brasil.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            Quero vender noutro país
          </a>
        </div>

        <div className={styles.grid}>
          {STEPS.map((item, idx) => (
            <motion.div
              key={item.num}
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <span className={styles.number}>{item.num}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
