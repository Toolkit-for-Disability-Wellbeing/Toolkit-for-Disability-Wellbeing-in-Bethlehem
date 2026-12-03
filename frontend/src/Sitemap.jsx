import { Link } from 'react-router-dom'
import BackLink from './BackLink'
import Breadcrumb from './Breadcrumb'
import './Sitemap.css'

function Sitemap() {
  return (
    <>
      <main className="container">
        <Breadcrumb />
        <div className="sitemap">
          <header className="sitemap-header">
            <BackLink to="/">Back Home</BackLink>
            <h1>Site Map</h1>
          </header>

        <section className="sitemap-section">
          <h2>Main Pages</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/resources">Immediate Resources</Link></li>
            <li><Link to="/community-stories">Community Stories</Link></li>
            <li><Link to="/policy-gaps">Policy & Service Gaps</Link></li>
            <li><Link to="/disability-activism">Disability Activism</Link></li>
            <li><Link to="/submit">Submit a Resource or Story</Link></li>
          </ul>
        </section>

        <section className="sitemap-section">
          <h2>Information & Support</h2>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/sitemap">Site Map</Link></li>
            {/* <li><Link to="/disclaimers">Disclaimers</Link></li> */}
            <li><Link to="/accessibility-statement">Accessibility Statement</Link></li>
            {/* <li><Link to="/privacy-policy">Privacy Policy</Link></li> */}
          </ul>
        </section>

        {/* <section className="sitemap-section">
          <h2>Resources by Category</h2>
          <ul>
            <li>Healthcare Resources</li>
            <li>Legal Aid Services</li>
            <li>Housing & Accessibility</li>
            <li>Community Support</li>
            <li>Employment Services</li>
          </ul>
        </section> */}

        {/* <section className="sitemap-section">
          <h2>Community Content</h2>
          <p>Browse individual community stories and lived experiences shared by disabled residents of Bethlehem.</p>
          <Link to="/community-stories" className="inline-link">View All Stories</Link>
        </section> */}
      </div>
      </main>
    </>
  )
}

export default Sitemap
