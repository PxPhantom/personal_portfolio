import { useEffect, useRef } from 'react';
import '../css/main_background.css';

function MainBackground() {
  const starContainer = useRef(null);

  useEffect(() => {
    const symbols = ['.', '_', '|'];
    const count = 80;

    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      star.innerText = symbols[Math.floor(Math.random() * symbols.length)];

      star.style.left = `${Math.random() * 100}vw`;
      star.style.top = `${Math.random() * 100}vh`;
      star.style.fontSize = `${Math.random() * 6 + 8}px`;
      star.style.animationDuration = `${Math.random() * 10 + 10}s`;
      star.style.opacity = `${Math.random() * 0.5 + 0.3}`;

      starContainer.current.appendChild(star);
    }
  }, []);

  return (
    <div className="star_bg" ref={starContainer}></div>
  );
}
export default MainBackground;
