import '../css/about_page.css';
import * as img from '../img/images.js';
function AboutPage() {
    return(
        <div className='about_page'>
            <h1>About Me</h1>
            <div className='about_container'>
                <img src={img.avatar} alt="avatar_logo"></img>
                <h3>[Name]</h3>
                <p id='hobby'>Games • Coding • Music</p>
                <span>I enjoy music while coding or playing games. Here are some of my favorite games that inspired me.</span>
                <hr className='line'></hr>
                <p id='disclaimer'>[Game names are used for reference only. All rights belong to their respective owners.]</p>
                <div className="game_list_container">
                <ul className="games-list">
                    <li><span>BTD 5 & 6</span></li>
                    <li><span>City Skylines</span></li>
                    <li><span>Dyson Sphere</span></li>
                    <li><span>Escapist 1 & 2</span></li>
                    <li><span>Factorio</span></li>
                    <li><span>Infinitode 2</span></li>
                    <li><span>Mindustry</span></li>
                    <li><span>Minecraft</span></li>
                    <li><span>Oxygen Not Included</span></li>
                    <li><span>Plague Inc</span></li>
                    <li><span>Poly Bridge 1, 2, 3</span></li>
                    <li><span>Project Zomboid</span></li>
                    <li><span>RimWorld</span></li>
                    <li><span>Terraria</span></li>
                    <li><span>Scrap Mechanic</span></li>
                    <li><span>Satisfactory</span></li>
                    <li><span>Stardew Valley</span></li>
                    <li><span>Your Chronicle</span></li>
                </ul>                  
            </div>
            </div>
        </div>
    );
}
export default AboutPage;