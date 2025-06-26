import '../css/homepage.css';
import {Cursor, useTypewriter} from 'react-simple-typewriter';
function Project() {
  alert("redirect")
};
function Contact() {
  alert("redirect")
};
function HomePage() {
  const [text] = useTypewriter({
    words: ["Front_End","Back_End","Web", "Computer"],
    loop: {},
  })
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
    </div>
  );
}

export default HomePage;