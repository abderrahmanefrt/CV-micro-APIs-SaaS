import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Key, Copy, Check, Zap, ScanText, Eraser, Search,
  ArrowRight, Eye, EyeOff, Activity, TrendingUp
} from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { apiKey, email, credits } = useAuth();
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyApiKey = () => {
    if (apiKey) {
      navigator.clipboard.writeText(apiKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const maskedKey = apiKey
    ? apiKey.substring(0, 8) + '••••••••••••' + apiKey.substring(apiKey.length - 4)
    : '';

  const creditPercentage = Math.min((credits / 100) * 100, 100);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="dashboard-header-text">
          <h1>Dashboard</h1>
          <p>Bienvenue, <strong>{email}</strong></p>
        </div>
        <Link to="/playground" className="btn btn-primary btn-md">
          <Zap size={16} />
          Tester les APIs
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon stat-icon-credits">
            <Zap size={22} />
          </div>
          <div className="stat-card-info">
            <span className="stat-card-label">Crédits restants</span>
            <span className="stat-card-value">{credits}</span>
          </div>
          <div className="stat-card-bar">
            <div
              className="stat-card-bar-fill"
              style={{ width: `${creditPercentage}%` }}
            />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon stat-icon-calls">
            <Activity size={22} />
          </div>
          <div className="stat-card-info">
            <span className="stat-card-label">Appels aujourd'hui</span>
            <span className="stat-card-value">{100 - credits}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon stat-icon-trend">
            <TrendingUp size={22} />
          </div>
          <div className="stat-card-info">
            <span className="stat-card-label">Crédits utilisés</span>
            <span className="stat-card-value">{100 - credits}%</span>
          </div>
        </div>
      </div>

      {/* API Key Section */}
      <div className="dashboard-section">
        <div className="section-title">
          <Key size={18} />
          <h2>Votre clé API</h2>
        </div>

        <div className="api-key-card">
          <p className="api-key-description">
            Utilisez cette clé dans l'en-tête <code>x-api-key</code> de vos requêtes HTTP.
            Gardez-la secrète et ne la partagez jamais.
          </p>

          <div className="api-key-display">
            <code className="api-key-value">
              {showKey ? apiKey : maskedKey}
            </code>
            <div className="api-key-actions">
              <button
                className="icon-btn"
                onClick={() => setShowKey(!showKey)}
                title={showKey ? 'Masquer' : 'Afficher'}
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              <button
                className="icon-btn"
                onClick={copyApiKey}
                title="Copier"
              >
                {copied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {copied && (
            <div className="copy-toast">
              <Check size={14} />
              Clé copiée dans le presse-papiers
            </div>
          )}
        </div>
      </div>

      {/* Quick Access Services */}
      <div className="dashboard-section">
        <div className="section-title">
          <Activity size={18} />
          <h2>Services disponibles</h2>
        </div>

        <div className="quick-services">
          <Link to="/playground" className="quick-service-card" state={{ service: 'ocr' }}>
            <div className="qs-icon qs-icon-ocr">
              <ScanText size={24} />
            </div>
            <div className="qs-info">
              <h3>OCR</h3>
              <p>Extraction de texte depuis une image</p>
            </div>
            <code className="qs-endpoint">POST /api/ocr</code>
            <ArrowRight size={18} className="qs-arrow" />
          </Link>

          <Link to="/playground" className="quick-service-card" state={{ service: 'remove-bg' }}>
            <div className="qs-icon qs-icon-bg">
              <Eraser size={24} />
            </div>
            <div className="qs-info">
              <h3>Remove BG</h3>
              <p>Supprimer l'arrière-plan d'une image</p>
            </div>
            <code className="qs-endpoint">POST /api/remove-bg</code>
            <ArrowRight size={18} className="qs-arrow" />
          </Link>

          <Link to="/playground" className="quick-service-card" state={{ service: 'detect' }}>
            <div className="qs-icon qs-icon-detect">
              <Search size={24} />
            </div>
            <div className="qs-info">
              <h3>Détection d'objets</h3>
              <p>Identifier les objets dans une image</p>
            </div>
            <code className="qs-endpoint">POST /api/detect-objects</code>
            <ArrowRight size={18} className="qs-arrow" />
          </Link>
        </div>
      </div>

      {/* Usage Example */}
      <div className="dashboard-section">
        <div className="section-title">
          <Key size={18} />
          <h2>Exemple d'utilisation</h2>
        </div>

        <div className="code-example">
          <div className="code-window">
            <div className="code-titlebar">
              <div className="code-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <span className="code-filename">example.py</span>
            </div>
            <pre className="code-content">
              <code>{`import requests

# Votre clé API
API_KEY = "${showKey && apiKey ? apiKey : 'votre_clé_api'}"

# Appel OCR
response = requests.post(
    "http://localhost:8000/api/ocr",
    headers={"x-api-key": API_KEY},
    files={"file": open("image.png", "rb")}
)

result = response.json()
print(result["texte_extrait"])
print(f"Crédits restants: {result['credits_restants']}")`}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
