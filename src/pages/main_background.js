import { useEffect, useRef } from 'react';
import '../css/main_background.css';

function MainBackground() {
  const starContainer = useRef(null);

  useEffect(() => {
    const symbols = ['.', '_', '|'];
    const count = 80;

    starContainer.current.innerHTML = '';

    const createStar = () => {
      const star = document.createElement('span');
      star.className = 'star';
      star.innerText = symbols[Math.floor(Math.random() * symbols.length)];

      const rand = (min, max) => Math.random() * (max - min) + min;

      star.style.left = `${rand(0, 100)}vw`;
      star.style.top = `${rand(0, 100)}vh`;
      star.style.fontSize = `${rand(8, 14)}px`;
      star.style.opacity = `${rand(0.3, 0.8)}`;

      star.style.animation = `
        fall ${rand(10, 20)}s linear ${rand(0, 5)}s infinite,
        twinkle ${rand(1.5, 2.5)}s ease-in-out ${rand(0, 2)}s infinite
      `;

      return star;
    };

    for (let i = 0; i < count; i++) {
      starContainer.current.appendChild(createStar());
    }
  }, []);

  return <div className="star_bg" ref={starContainer} />;
}
export default MainBackground;