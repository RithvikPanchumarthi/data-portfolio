import React, { useEffect, useRef } from 'react';
import LazyFloatPool from './ui/lazy-float-pool';

const INTRO_MS = 2000;
const castSrc = `${import.meta.env.BASE_URL}pool-cast.webp`;

// Full-screen pool shown for INTRO_MS on load, before the Elias ink splash. A click or any key skips it.
const PoolIntro = ({ onDone }) => {
  const doneRef = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      onDone();
    };
    const timer = window.setTimeout(finish, INTRO_MS);
    window.addEventListener('keydown', finish);
    window.addEventListener('pointerdown', finish);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('pointerdown', finish);
    };
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-[60]">
      <LazyFloatPool height="100svh" interactive={false} castSrc={castSrc} />
    </div>
  );
};

export default PoolIntro;
