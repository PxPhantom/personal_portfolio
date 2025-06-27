import { useState } from 'react';
import '../css/featured_project_page.css';
const projects = [
{
    name: 'WebPrints',
    description: 'A web app where users can upload files for printing and delivery. Built with HTML, CSS, JavaScript, and Flask, it connects to a MySQL database hosted on PythonAnywhere. Handles file uploads, user info, and order tracking.',
    tech: 'HTML, CSS, JavaScript, Flask',
    iframe: 'https://webprints.pythonanywhere.com/guest_dashboard',
    github: 'https://github.com/CGPixel/FlaskPSD.git',
    speed: '7s',
    scrollHeight: '-24vw',
},
{
    name: '[Project 2]',
    description: '[Project 2 Description]',
    tech: '[List]',
    iframe: 'http://localhost:3000/',
    github: '#',
    speed: '5s',
    scrollHeight: '-10vw',
},
{
    name: '[Project 3]',
    description: '[Project 3 Description]',
    tech: '[List]',
    iframe: 'http://localhost:3000/',
    github: '#',
    speed: '5s',
},
];
function FeaturedProjectPage() {
    const [index, setIndex] = useState(0);
    const next = () => {
        if (index + 2 < projects.length) {
        setIndex(index + 1);
        }
    };
    const prev = () => {
        if (index > 0) {
        setIndex(index - 1);
        }
    };
    return (
        <div className='project_page' id='project'>
            <h1>Featured Projects</h1>
            <div className="project_wrapper">
            <button className="carousel_btn left" onClick={prev} disabled={index === 0}> &larr; </button>
            <div className='project_container'>
                {[projects[index], projects[index + 1]].map((project, i) => project ? (
                    <div key={i} className={`project_${i === 0 ? '1' : '2'}`}>
                        <div className='website_scroll'>
                            <iframe title={project.name} className='website_url' src={project.iframe} allowFullScreen sandbox='allow-scripts allow-same-origin allow-forms' style={{ animationDuration: project.speed, '--scroll-distance': project.scrollHeight || '-48vw'}} />
                        </div>
                        <div className='project_content'>
                            <h2 className='project_name'>{project.name}</h2>
                            <p className='project_description'>{project.description}</p>
                            <p className='tech'>Tech: {project.tech}</p>
                        </div>
                    <a className='github_btn' href={project.github} target='_blank' rel='noreferrer'>Github</a>
                    </div>
                ) : null
                )}
            </div>
            <button className="carousel_btn right" onClick={next} disabled={index + 2 >= projects.length}> &rarr; </button>
            </div>
        </div>
    );
}

export default FeaturedProjectPage;