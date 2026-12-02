'use client';

import { useEffect, useState } from 'react';

interface TypewriterOptions {
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseMs?: number;
  blinkMs?: number;
}

/**
 * Cycles through a list of phrases with a typing/deleting animation and blinking cursor.
 */
export function useTypewriter(
  phrases: readonly string[],
  options: TypewriterOptions = {},
) {
  const {
    typeSpeed = 50,
    deleteSpeed = 25,
    pauseMs = 2000,
    blinkMs = 520,
  } = options;

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const blink = setInterval(() => setCursorOn((v) => !v), blinkMs);
    return () => clearInterval(blink);
  }, [blinkMs]);

  useEffect(() => {
    if (phrases.length === 0) return;

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < currentPhrase.length) {
      timeout = setTimeout(() => {
        setText(currentPhrase.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, typeSpeed);
    } else if (!isDeleting && charIndex >= currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText(currentPhrase.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, deleteSpeed);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
      }, 0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, phrases, typeSpeed, deleteSpeed, pauseMs]);

  return { text, cursorOn };
}
