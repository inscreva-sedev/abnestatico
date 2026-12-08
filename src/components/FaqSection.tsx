'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import styles from './FaqSection.module.css';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Os cursos e a mentoria dão certificado?',
    answer:
      'Sim. Todos os participantes que concluem os programas de formação, mentorias empresariais ou bootcamps da ABN recebem um certificado oficial reconhecido pela AfroBiz Network e parceiros.',
  },
  {
    question: 'Posso participar se não estiver em Moçambique?',
    answer:
      'Sim. A maioria dos nossos cursos, mentorias e eventos do Business Leaders Connect decorrem em formato online ou híbrido, com participação activa de Angola, Guiné-Bissau, São Tomé e Príncipe, Cabo Verde, Brasil e diáspora.',
  },
  {
    question: 'Há preço para estudantes?',
    answer:
      'Sim. A ABN pratica tarifas diferenciadas para estudantes e jovens empreendedores em programas seleccionados (como a Mentoria Empresarial ABN com taxa reduzida para estudantes), além de bolsas parciais e integrais.',
  },
  {
    question: 'Como pago a inscrição?',
    answer:
      'O pagamento pode ser efectuado via M-Pesa, e-Mola, transferência bancária em Moçambique ou transferência internacional / Western Union para outros países. Após o envio do pedido pelo WhatsApp ou formulário, a equipa partilha as referências oficiais.',
  },
  {
    question: 'A ABN é uma empresa registada?',
    answer:
      'Sim. A Afrobiz Network ABN, SU, Lda é uma empresa legalmente registada em Maputo, Moçambique (NUEL 105074664 · NUIT 402200456), com sede internacional no Edifício das Bombas da Galp, na Mahotas.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>PERGUNTAS FREQUENTES</span>
          <h2 className={styles.title}>Antes de se inscrever</h2>
        </div>

        <div className={styles.list}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className={styles.item}>
                <button
                  type="button"
                  className={styles.questionBtn}
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`} aria-hidden="true">
                    <ChevronRight size={15} />
                  </span>
                  <span className={styles.questionText}>{item.question}</span>
                </button>
                {isOpen && <div className={styles.answer}>{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
