import '../css/technical_skill_page.css';
function TechnicalSkillsPage() {
    return(
        <div className='technical_skill_page'>
            <h1>Technical Skills</h1>
            <div className='skill_container'>
                <div className='left'>
                    <div className="skill_category">
                        <h3>Programming Languages</h3>
                        <ul>
                            <li>Python</li>
                            <li>JavaScript</li>
                            <li>C++</li>
                            <li>CSS</li>
                        </ul>
                    </div>
                    <div className="skill_category">
                        <h3>Web Development</h3>
                        <ul>
                            <li>Flask</li>
                            <li>JavaScript</li>
                            <li>CSS</li>
                        </ul>
                    </div>
                </div>
                <div className='right'>
                    <div className="skill_category">
                        <h3>Software & Tools</h3>
                        <ul>
                            <li>Photoshop</li>
                            <li>Premiere Pro</li>
                            <li>Excel</li>
                            <li>Word</li>
                        </ul>
                    </div>
                    <div className="skill_category">
                        <h3>Networking</h3>
                        <ul>
                            <li>Basic Routing & Switching</li>
                            <li>TCP/IP Fundamentals</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default TechnicalSkillsPage;