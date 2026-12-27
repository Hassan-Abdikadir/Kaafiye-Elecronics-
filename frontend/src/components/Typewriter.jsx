import { useEffect, useState } from 'react';

export default function Typewriter({ phrases, typingSpeed = 65, deletingSpeed = 35, pauseMs = 1500 }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex % phrases.length] || '';
    let timer;

    if (!deleting && text.length < current.length) {
      timer = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed);
    } else if (!deleting && text.length === current.length) {
      timer = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text.length > 0) {
      timer = setTimeout(() => setText(current.slice(0, text.length - 1)), deletingSpeed);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [text, deleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <div className="typewriter-line" aria-live="polite">
      <span>{text}</span>
      <span className="typewriter-cursor" />
    </div>
  );
}
