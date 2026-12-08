'use client';

import Image from 'next/image';
import styles from './PresidentMessage.module.css';
import { useLanguage } from '@/lib/LanguageContext';

export default function PresidentMessage() {
  const { language } = useLanguage();
  const isPt = language === 'pt';

  return (
    <section className={styles.section} id="mensagem-presidente">
      <div className={styles.container}>
        <div className={styles.photoBox}>
          <Image
            src="/especialistas/Culpa Francisco.jpg"
            alt="Culpa Francisco Xavier Lissamo"
            fill
            sizes="(max-width: 860px) 320px, 320px"
            className={styles.photo}
          />
        </div>

        <div>
          <p className={styles.eyebrow}>
            {isPt ? 'MENSAGEM DO PRESIDENTE' : "PRESIDENT'S MESSAGE"}
          </p>
          <h2 className={styles.quote}>
            {isPt
              ? '"Conectando mentes, impulsionando negócios e transformando África e o Mundo."'
              : '"Connecting minds, boosting businesses, and transforming Africa and the World."'}
          </h2>
          <p className={styles.body}>
            {isPt
              ? 'Culpa Francisco Xavier Lissamo, fundador e presidente, convida empreendedores, inovadores, investidores e instituições a entrar numa comunidade de aprendizagem, contactos, incubação e aceleração.'
              : 'Culpa Francisco Xavier Lissamo, Founder and President, invites entrepreneurs, innovators, investors, and institutions to join a community built for learning, networking, incubation, and acceleration.'}
          </p>

          <div className={styles.actions}>
            <a href="#contacto" className={styles.btnPrimary}>
              {isPt ? 'Juntar-me à Rede' : 'Join the Network'}
            </a>
            <a href="#equipa" className={styles.btnOutline}>
              {isPt ? 'Conhecer a Equipa' : 'Meet the Team'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
