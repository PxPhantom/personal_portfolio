import '../css/homepage.css';
import {useTypewriter} from 'react-simple-typewriter';
import {MdOutlineKeyboardArrowDown} from "react-icons/md";
import { useState, useEffect } from 'react';

function Project() {
  alert("redirect")
};
function Contact() {
  alert("redirect")
};
function HomePage() {
  const [text] = useTypewriter({
    words: ["Front End","Back End","Web"],
    loop: {},
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 1000
  })
  const [showArrow, setShowArrow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setShowArrow(false);
      } else {
        setShowArrow(true);
      }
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
        <button className='project_btn' onClick={Project}>View Projects</button>
        <button className='contact_btn' onClick={Contact}>Contact Me</button>
      </div>
      <div className={`scroll_indicator ${showArrow ? 'visible' : 'hidden'}`}>
        <MdOutlineKeyboardArrowDown className="arrow_down" />
      </div>
    </div>
  );
}

export default HomePage;