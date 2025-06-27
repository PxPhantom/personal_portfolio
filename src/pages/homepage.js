import '../css/homepage.css';
import { useTypewriter } from 'react-simple-typewriter';
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { useState, useEffect } from 'react';

function HomePage() {
  const [text] = useTypewriter({
    words: ["Front End", "Back End", "Web"],
    loop: {},
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 1000
  });

  const [showArrow, setShowArrow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowArrow(window.scrollY <= 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="home_page">
      <div className='greeting'>
        <h1>Hello, I'm</h1><p>Jairus</p>
      </div>
      <div className='typewriter'>
        <p id='skill'>{text}</p><span id="skill">Developer</span>
      </div>
      <span id='one_line'>Connecting Vision and Logic into Reality.</span>
      <div className='button_align'>
        <a className='project_btn' href='#project'>View Projects</a>
        <a className='contact_btn' href='#contact'>Contact Me</a>
      </div>
      <div className={`scroll_indicator ${showArrow ? 'visible' : 'hidden'}`}>
        <MdOutlineKeyboardArrowDown className="arrow_down" />
      </div>
    </div>
  );
}

export default HomePage;