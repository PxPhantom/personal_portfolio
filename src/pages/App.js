import { useState } from 'react';
import Intro from './intro';
import HomePage from './homepage';
import FeaturedProjectPage from './featured_project_page';
import AboutPage from './about_page';
import TechnicalSkillsPage from './technical_skill_page';
import MainBackground from './main_background';

function App() {
    const [showIntro, setShowIntro] = useState(true);
    return (
    <>
        {showIntro && <Intro onFinish={() => setShowIntro(false)} />}
        <MainBackground />
        <HomePage />
        <FeaturedProjectPage />
        <AboutPage />
        <TechnicalSkillsPage />
    </>
    );
}
export default App;