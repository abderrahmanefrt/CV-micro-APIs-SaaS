import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Eye, ScanText, Eraser, Search, Zap, Shield, Clock,
  Code2, ArrowRight, ChevronRight, Sparkles, Globe
} from 'lucide-react';
import './Landing.css';

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-glow hero-glow-1" />
          <div className="hero-glow hero-glow-2" />
          <div className="hero-grid" />
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Plateforme de Computer Vision</span>
            <ChevronRight size={14} />
          </div>

          <h1 className="hero-title">
            La puissance de la
            <br />
            <span className="gradient-text">Computer Vision</span>
            <br />
            en une API
          </h1>

          <p className="hero-description">
            Intégrez l'OCR, la suppression de fond et la détection d'objets dans vos
            applications en quelques lignes de code. Simple, rapide, puissant.
          </p>

          <div className="hero-actions">
            <Link
              to={isAuthenticated ? '/playground' : '/register'}
              className="btn btn-primary btn-lg"
            >
              <Zap size={18} />
              Commencer gratuitement
              <ArrowRight size={18} />
            </Link>
            <Link to="/docs" className="btn btn-ghost btn-lg">
              <Code2 size={18} />
              Voir la documentation
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">3</span>
              <span className="stat-label">APIs disponibles</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">100</span>
              <span className="stat-label">Crédits gratuits</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">&lt;2s</span>
              <span className="stat-label">Temps de réponse</span>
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
    headers={"x-api-key": "votre_clé_api"},
    files={"file": open("image.png", "rb")}
)

print(response.json())
# {"texte_extrait": "Bonjour le monde !"}`}</code>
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
            <h2>Trois APIs puissantes, <span className="gradient-text">une seule plateforme</span></h2>
            <p>Chaque service est optimisé pour la performance et la précision.</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon service-icon-ocr">
                <ScanText size={28} />
              </div>
              <h3>OCR — Extraction de texte</h3>
              <p>
                Extrayez le texte de n'importe quelle image avec une précision remarquable.
                Support multilingue et reconnaissance de documents complexes.
              </p>
              <div className="service-endpoint">
                <code>POST /api/ocr</code>
              </div>
              <ul className="service-features">
                <li>Support multilingue</li>
                <li>Documents & photos</li>
                <li>Haute précision</li>
              </ul>
            </div>

            <div className="service-card featured">
              <div className="service-popular">Populaire</div>
              <div className="service-icon service-icon-bg">
                <Eraser size={28} />
              </div>
              <h3>Remove BG — Suppression de fond</h3>
              <p>
                Supprimez automatiquement l'arrière-plan de vos images.
                Résultats professionnels en quelques secondes.
              </p>
              <div className="service-endpoint">
                <code>POST /api/remove-bg</code>
              </div>
              <ul className="service-features">
                <li>Découpe précise</li>
                <li>Fond transparent PNG</li>
                <li>Portraits & objets</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon service-icon-detect">
                <Search size={28} />
              </div>
              <h3>Detect — Détection d'objets</h3>
              <p>
                Identifiez et localisez automatiquement les objets dans vos images
                grâce à YOLOv8, le modèle le plus rapide.
              </p>
              <div className="service-endpoint">
                <code>POST /api/detect-objects</code>
              </div>
              <ul className="service-features">
                <li>80+ classes d'objets</li>
                <li>Bounding boxes</li>
                <li>Score de confiance</li>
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
              Comment ça marche
            </div>
            <h2>Prêt en <span className="gradient-text">3 étapes</span></h2>
            <p>Commencez à utiliser nos APIs en moins de 5 minutes.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">
                <Shield size={24} />
              </div>
              <h3>Créez votre compte</h3>
              <p>Inscrivez-vous gratuitement et recevez votre clé API unique avec 100 crédits offerts.</p>
            </div>

            <div className="step-connector">
              <ArrowRight size={20} />
            </div>

            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">
                <Code2 size={24} />
              </div>
              <h3>Intégrez l'API</h3>
              <p>Envoyez vos images via HTTP avec votre clé API. Compatible avec tous les langages.</p>
            </div>

            <div className="step-connector">
              <ArrowRight size={20} />
            </div>

            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">
                <Eye size={24} />
              </div>
              <h3>Recevez les résultats</h3>
              <p>Obtenez vos résultats en JSON en moins de 2 secondes. Simple et efficace.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section features">
        <div className="section-container">
          <div className="section-header">
            <div className="section-badge">
              <Sparkles size={14} />
              Avantages
            </div>
            <h2>Pourquoi choisir <span className="gradient-text">VisionAPI</span> ?</h2>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <Zap size={22} className="feature-icon" />
              <h4>Ultra rapide</h4>
              <p>Temps de réponse inférieur à 2 secondes pour tous les services.</p>
            </div>
            <div className="feature-card">
              <Shield size={22} className="feature-icon" />
              <h4>Sécurisé</h4>
              <p>Authentification par clé API. Vos données sont protégées.</p>
            </div>
            <div className="feature-card">
              <Code2 size={22} className="feature-icon" />
              <h4>Simple à intégrer</h4>
              <p>API REST standard. Compatible avec tous les langages de programmation.</p>
            </div>
            <div className="feature-card">
              <Clock size={22} className="feature-icon" />
              <h4>Système de crédits</h4>
              <p>Payez uniquement ce que vous utilisez. 100 crédits gratuits pour commencer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="section-container">
          <div className="cta-card">
            <div className="cta-bg">
              <div className="cta-glow" />
            </div>
            <h2>Prêt à commencer ?</h2>
            <p>
              Créez votre compte gratuitement et commencez à utiliser nos APIs
              de computer vision dès maintenant.
            </p>
            <Link
              to={isAuthenticated ? '/playground' : '/register'}
              className="btn btn-primary btn-lg"
            >
              <Zap size={18} />
              Démarrer avec 100 crédits gratuits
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
            <p>Plateforme de Computer Vision as a Service</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Produit</h4>
              <Link to="/docs">Documentation</Link>
              <Link to="/pricing">Tarifs</Link>
              <Link to="/playground">Playground</Link>
            </div>
            <div className="footer-col">
              <h4>Compte</h4>
              <Link to="/register">Inscription</Link>
              <Link to="/login">Connexion</Link>
              <Link to="/dashboard">Dashboard</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 VisionAPI. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
