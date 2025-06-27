import '../css/intro.css';
import { useEffect, useState } from 'react';

function Intro({ onFinish }) {
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const nameDuration = 1000 + "I'M JAIRUS".length * 100;
    const slicesDelay = nameDuration + 300;

    const startAnimTimer = setTimeout(() => {
      setStartAnimation(true);
    }, slicesDelay);

    const finishTimer = setTimeout(() => {
      if (onFinish) onFinish();
    }, slicesDelay + 1500);

    return () => {
      clearTimeout(startAnimTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  const name = "My Portfolio";

  return (
    <div className="intro-container">
      <div className="name-slide-up">
        {name.split('').map((char, index) => (
          <span key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>

      <div className="slices-container">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={`slice ${startAnimation ? 'animate' : ''}`}
            style={{
              left: `${i * 10}%`,
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}
export default Intro;