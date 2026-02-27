import {Link} from 'react-router'
import './index.css'

const Home = () => {
  const features = [
    {title: 'Create & Edit Notes', icon: '📝'},
    {title: 'Delete Notes', icon: '🗑️'},
    {title: 'Search Notes', icon: '🔍'},
    {title: 'View All Notes', icon: '📋'},
  ]

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">🗒️ Note Keeper</h1>
        <p className="hero-subtitle">
          Keep your thoughts organized. Write notes, search, edit, and manage
          them effortlessly.
        </p>
        <Link to="/notes">
          <button type="button" className="hero-button">
            Get Started
          </button>
        </Link>
      </div>

      <div className="features-section">
        <h2 className="features-title">Why You'll Love It</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <span className="feature-icon">{feature.icon}</span>
              <p className="feature-text">{feature.title}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="decor-circle circle1"></div>
      <div className="decor-circle circle2"></div>
      <div className="decor-circle circle3"></div>
    </div>
  )
}

export default Home
