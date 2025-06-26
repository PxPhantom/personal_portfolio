import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import HomePage from '../src/pages/homepage';
import FeaturedProjectPage from '../src/pages/featured_project_page';
import AboutPage from '../src/pages/about_page';
import TechnicalSkillsPage from '../src/pages/technical_skill_page';
import MainBackground from '../src/pages/main_background';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <MainBackground />
    <HomePage />
    <FeaturedProjectPage />
    <AboutPage />
    <TechnicalSkillsPage />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
