import '../css/technical_skill_page.css';
import * as img from '../img/images.js';
import { FaPython } from "react-icons/fa";
import { TbBrandCpp } from "react-icons/tb";
import { FaFlask } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { IoLogoCss3 } from "react-icons/io";
import { FaHtml5 } from "react-icons/fa";
import { DiPhotoshop } from "react-icons/di";
import { SiAdobepremierepro } from "react-icons/si";
import { FaFileExcel } from "react-icons/fa";
import { FaFileWord } from "react-icons/fa";
function TechnicalSkillsPage() {
    return(
        <div className='technical_skill_page'>
            <h1>Technical Skills</h1>
            <div className='skill_container'>
                <div className='left'>
                    <div className="skill_category">
                        <h3>Programming Languages</h3>
                        <ul>
                            <li><FaPython /> Python</li>
                            <li><TbBrandCpp /> C++</li>
                        </ul>
                    </div>
                    <div className="skill_category">
                        <h3>Web Development</h3>
                        <ul>
                            <li><FaFlask /> Flask</li>
                            <li><IoLogoJavascript /> JavaScript</li>
                            <li><IoLogoCss3 /> CSS</li>
                            <li><FaHtml5 /> HTML</li>
                        </ul>
                    </div>
                </div>
                <div className='right'>
                    <div className="skill_category">
                        <h3>Software & Tools</h3>
                        <ul>
                            <li><DiPhotoshop /> Photoshop</li>
                            <li><SiAdobepremierepro /> Premiere Pro</li>
                            <li><FaFileExcel /> Excel</li>
                            <li><FaFileWord /> Word</li>
                        </ul>
                    </div>
                    <div className="skill_category">
                        <div className='certificate_container'>
                            <h3>Certificates</h3>
                            <ul>
                                <div className='netacad_col'>
                                    <li><iframe src={img.netacad_1} title='Netacad Certificate'></iframe></li>
                                    <li><iframe src={img.netacad_2} title='Netacad Certificate'></iframe></li>
                                </div>
                                <div className='nstp_col'>
                                    <li><iframe src={img.nstp_1} title='NSTP Certificate'></iframe></li>
                                    <li><iframe src={img.nstp_2} title='NSTP Certificate'></iframe></li>
                                </div>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default TechnicalSkillsPage;