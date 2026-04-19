import { useState, useEffect } from 'react';
import './Hero.css';
import bgImage from '../assets/cafe_hero_bg.png';

const aiTaglines = [
  "A brilliant awakening to the senses.",
  "[AI_GEN]: Optimizing your caffeine intake...",
  "[NEURAL_CORE]: Predicting the perfect roast...",
  "Lumina: Where algorithms meet artistry.",
  "Brewed by machines, enjoyed by humans."
];

const Hero = () => {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const cycle = setInterval(() => {
      setTaglineIndex(prev => (prev + 1) % aiTaglines.length);
    }, 4000);
    return () => clearInterval(cycle);
  }, []);

  return (
    <header className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${bgImage})` }}></div>
      <div className="hero-overlay"></div>
      <div className="hero-content animate-in">
        <h1>Lumina</h1>
        <p className="ai-tagline" key={taglineIndex}>{aiTaglines[taglineIndex]}</p>
        <a href="#menu" className="hero-btn">Explore Sublimity</a>
      </div>
    </header>
  );
};

export default Hero;
