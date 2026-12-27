import { useEffect, useState } from 'react';

export default function IntroSplash() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`intro-splash ${hidden ? 'off' : ''}`} aria-hidden={hidden}>
      <div className="intro-box">
        <img src="/kaafiye-logo.jpg" alt="Kaafiye Electronics Logo" />
        <div className="intro-bar">
          <span />
        </div>
      </div>
    </div>
  );
}
