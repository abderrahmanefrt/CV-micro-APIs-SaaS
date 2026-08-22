import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Eye, ScanText, Eraser, Search, Zap, Shield, Clock,
  Code2, ArrowRight, ChevronRight, Globe, Server
} from 'lucide-react';
import './Landing.css';

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-grid" />
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <Server size={14} />
            <span>Computer Vision Infrastructure</span>
            <ChevronRight size={14} />
          </div>

          <h1 className="hero-title">
            The power of
            <br />
            <span className="gradient-text">Computer Vision</span>
            <br />
            in one API
          </h1>

          <p className="hero-description">
            Integrate OCR, background removal, and object detection into your
            applications with just a few lines of code. Simple, fast, powerful.
          </p>

          <div className="hero-actions">
            <Link
              to={isAuthenticated ? '/playground' : '/register'}
              className="btn btn-primary btn-lg"
            >
              <Zap size={18} />
              Start for free
              <ArrowRight size={18} />
            </Link>
            <Link to="/docs" className="btn btn-ghost btn-lg">
              <Code2 size={18} />
              View Documentation
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">3</span>
              <span className="stat-label">Available APIs</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">100</span>
              <span className="stat-label">Free Credits</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">&lt;2s</span>
              <span className="stat-label">Response Time</span>
            </div>
          </div>
        </div>

        {/* Code Preview */}
        <div className="hero-code-preview">
          <div className="code-window">
            <div className="code-titlebar">
              <div className="code-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <span className="code-filename">request.py</span>
            </div>
            <pre className="code-content">
              <code>{`import requests

response = requests.post(
    "https://api.visionapi.io/api/ocr",
    headers={"x-api-key": "your_api_key"},
    files={"file": open("image.png", "rb")}
)

print(response.json())
# {"extracted_text": "Hello world!"}`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section services" id="services">
        <div className="section-container">
          <div className="section-header">
            <div className="section-badge">
              <Globe size={14} />
              Services
            </div>
            <h2>Three powerful APIs, <span className="gradient-text">one platform</span></h2>
            <p>Each service is optimized for performance and accuracy.</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon service-icon-ocr">
                <ScanText size={28} />
              </div>
              <h3>OCR — Text Extraction</h3>
              <p>
                Extract text from any image with remarkable accuracy.
                Multilingual support and complex document recognition.
              </p>
              <div className="service-endpoint">
                <code>POST /api/ocr</code>
              </div>
              <ul className="service-features">
                <li>Multilingual support</li>
                <li>Documents & photos</li>
                <li>High accuracy</li>
              </ul>
            </div>

            <div className="service-card featured">
              <div className="service-popular">Popular</div>
              <div className="service-icon service-icon-bg">
                <Eraser size={28} />
              </div>
              <h3>Remove BG — Background Removal</h3>
              <p>
                Automatically remove the background from your images.
                Professional results in seconds.
              </p>
              <div className="service-endpoint">
                <code>POST /api/remove-bg</code>
              </div>
              <ul className="service-features">
                <li>Precise cutouts</li>
                <li>Transparent PNG</li>
                <li>Portraits & objects</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon service-icon-detect">
                <Search size={28} />
              </div>
              <h3>Detect — Object Detection</h3>
              <p>
                Automatically identify and locate objects in your images
                using YOLOv8, the fastest model available.
              </p>
              <div className="service-endpoint">
                <code>POST /api/detect-objects</code>
              </div>
              <ul className="service-features">
                <li>80+ object classes</li>
                <li>Bounding boxes</li>
                <li>Confidence scores</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section how-it-works">
        <div className="section-container">
          <div className="section-header">
            <div className="section-badge">
              <Zap size={14} />
              How it works
            </div>
            <h2>Ready in <span className="gradient-text">3 steps</span></h2>
            <p>Start using our APIs in under 5 minutes.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">
                <Shield size={24} />
              </div>
              <h3>Create your account</h3>
              <p>Sign up for free and receive your unique API key with 100 free credits.</p>
            </div>

            <div className="step-connector">
              <ArrowRight size={20} />
            </div>

            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">
                <Code2 size={24} />
              </div>
              <h3>Integrate the API</h3>
              <p>Send your images via HTTP with your API key. Compatible with all languages.</p>
            </div>

            <div className="step-connector">
              <ArrowRight size={20} />
            </div>

            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">
                <Eye size={24} />
              </div>
              <h3>Get Results</h3>
              <p>Receive your JSON results in under 2 seconds. Simple and efficient.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section features">
        <div className="section-container">
          <div className="section-header">
            <div className="section-badge">
              <Server size={14} />
              Benefits
            </div>
            <h2>Why choose <span className="gradient-text">VisionAPI</span>?</h2>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <Zap size={22} className="feature-icon" />
              <h4>Ultra fast</h4>
              <p>Response time under 2 seconds for all services.</p>
            </div>
            <div className="feature-card">
              <Shield size={22} className="feature-icon" />
              <h4>Secure</h4>
              <p>API key authentication. Your data is protected.</p>
            </div>
            <div className="feature-card">
              <Code2 size={22} className="feature-icon" />
              <h4>Easy to integrate</h4>
              <p>Standard REST API. Compatible with all programming languages.</p>
            </div>
            <div className="feature-card">
              <Clock size={22} className="feature-icon" />
              <h4>Credit System</h4>
              <p>Pay only for what you use. 100 free credits to get started.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="section-container">
          <div className="cta-card">
            <div className="cta-bg">
            </div>
            <h2>Ready to start?</h2>
            <p>
              Create your free account and start using our computer vision
              APIs right away.
            </p>
            <Link
              to={isAuthenticated ? '/playground' : '/register'}
              className="btn btn-primary btn-lg"
            >
              <Zap size={18} />
              Start with 100 free credits
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="navbar-logo" style={{ textDecoration: 'none' }}>
              <div className="logo-icon">
                <Eye size={18} />
              </div>
              <span className="logo-text">Vision<span className="logo-accent">API</span></span>
            </div>
            <p>Computer Vision as a Service Platform</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Product</h4>
              <Link to="/docs">Documentation</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/playground">Playground</Link>
            </div>
            <div className="footer-col">
              <h4>Account</h4>
              <Link to="/register">Sign up</Link>
              <Link to="/login">Log in</Link>
              <Link to="/dashboard">Dashboard</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 VisionAPI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
