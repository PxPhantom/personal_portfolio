import '../css/homepage.css';
function Project() {
  alert("redirect")
};
function Contact() {
  alert("redirect")
};
function HomePage() {
  return (
    <div className="home_page">
      <div className='greeting'>
        <h1>Hello, I'm</h1><p>Jairus</p>
      </div>
      <span id='skill'>Frontend & Backend Developer</span>
      <span id='one_line'>Connecting Vision and Logic into Reality.</span>
      <div className='button_align'>
        <button className='project_btn' onClick={Project}>View Projects</button>
        <button className='contact_btn' onClick={Contact}>Contact Me</button>
      </div>
    </div>
  );
}

export default HomePage;
