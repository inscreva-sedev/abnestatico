'use client';

import { useState } from 'react';
import styles from './Courses.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { STATIC_COURSES, STATIC_CONFIG, StaticCourse } from '@/data/staticData';

export default function Courses() {
  const { language } = useLanguage();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = (courseTitle: string, id: string) => {
    const url = `${window.location.origin}/#cursos`;
    navigator.clipboard.writeText(`${courseTitle} - ABN Academia: ${url}`).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  const handleEnrollWhatsApp = (course: StaticCourse) => {
    const text = language === 'pt'
      ? `Olá ABN! Gostaria de me inscrever no curso *${course.title}* (${course.price} · ${course.duration}).`
      : `Hello ABN! I would like to enroll in *${course.title}* (${course.price} · ${course.duration}).`;
    window.open(`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className={styles.section} id="cursos">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badgeHeader}>
            {language === 'pt' ? 'Formação Executiva & Capacitação' : 'Executive Training & Capacity Building'}
          </span>
          <h2>{language === 'pt' ? 'Academia & Cursos Certificados' : 'Academy & Certified Courses'}</h2>
          <p>
            {language === 'pt'
              ? 'Acelere o desenvolvimento da sua empresa ou startup com bootcamps e formações práticas ministradas por mentores especialistas.'
              : 'Accelerate your business or startup development with bootcamps and hands-on training led by expert mentors.'}
          </p>
        </div>

        <div className={styles.grid}>
          {STATIC_COURSES.map((course) => (
            <div key={course.id} className={styles.card}>
              <div className={styles.imageContainer}>
                <img src={course.image} alt={course.title} className={styles.cardImage} />
                <div className={styles.imageOverlay} />

                <span className={styles.badgeTopLeft}>
                  {language === 'pt' ? 'Certificação ABN' : 'ABN Certificate'}
                </span>

                <span className={`${styles.priceTopRight} ${course.isPaid ? styles.paid : styles.free}`}>
                  {course.price}
                </span>
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.title}>{course.title}</h3>
                <p className={styles.desc}>{course.desc}</p>

                <div className={styles.meta}>
                  <span className={styles.metaItem}>{course.instructor}</span>
                  <span className={styles.metaItem}>{course.duration}</span>
                  <span className={styles.metaItem}>{course.lessons} {language === 'pt' ? 'Aulas' : 'Lessons'}</span>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <button
                  type="button"
                  onClick={() => handleEnrollWhatsApp(course)}
                  className={styles.enrollBtn}
                  style={{ border: 'none', cursor: 'pointer' }}
                >
                  {language === 'pt' ? 'Quero Inscrever-me' : 'Enroll Now'}
                </button>

                <div className={styles.shareGroup}>
                  <button
                    type="button"
                    className={styles.shareBtn}
                    onClick={() => handleCopyLink(course.title, course.id)}
                    title="Copiar link"
                  >
                    {copiedId === course.id ? 'Copiado!' : 'Copiar Link'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
