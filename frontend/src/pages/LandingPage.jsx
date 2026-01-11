import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate('/login');
  };

  return (
    <div className="landing-page">
      <div className="stars-container">
        <div className="stars-layer stars-layer-1"></div>
        <div className="stars-layer stars-layer-2"></div>
        <div className="stars-layer stars-layer-3"></div>
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          SWIFT LOGISTICS
        </h1>
        <h2 className="hero-subtitle">
          NEXT-GEN LOGISTICS
        </h2>
        <button className="cta-button" onClick={handleExplore}>
          Explore Platform
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
