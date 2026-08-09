import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Book, ScanText, Eraser, Search, Key, ChevronDown, ChevronRight,
  Copy, Check, Zap, ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Docs.css';

interface Endpoint {
  id: string;
  method: string;
  path: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  headers: { key: string; value: string; description: string }[];
  body: string;
  responseExample: string;
  curlExample: string;
}

const endpoints: Endpoint[] = [
  {
    id: 'ocr',
    method: 'POST',
    path: '/api/ocr',
    title: 'OCR — Extraction de texte',
    description: 'Extrait le texte contenu dans une image. Supporte les documents, photos, captures d\'écran et plus encore.',
    icon: <ScanText size={20} />,
    color: 'violet',
    headers: [
      { key: 'x-api-key', value: 'votre_clé_api', description: 'Votre clé API unique' },
      { key: 'Content-Type', value: 'multipart/form-data', description: 'Format de la requête' },
    ],
    body: 'file: Fichier image (PNG, JPG, WEBP) — max 10 Mo',
    responseExample: `{
  "texte_extrait": "Bonjour le monde !\\nCeci est un texte extrait...",
  "credits_restants": 99
}`,
    curlExample: `curl -X POST http://localhost:8000/api/ocr \\
  -H "x-api-key: votre_clé_api" \\
  -F "file=@image.png"`,
  },
  {
    id: 'remove-bg',
    method: 'POST',
    path: '/api/remove-bg',
    title: 'Remove BG — Suppression de fond',
    description: 'Supprime automatiquement l\'arrière-plan d\'une image et retourne un PNG avec fond transparent.',
    icon: <Eraser size={20} />,
    color: 'cyan',
    headers: [
      { key: 'x-api-key', value: 'votre_clé_api', description: 'Votre clé API unique' },
      { key: 'Content-Type', value: 'multipart/form-data', description: 'Format de la requête' },
    ],
    body: 'file: Fichier image (PNG, JPG, WEBP) — max 10 Mo',
    responseExample: `Réponse binaire : image/png
(Image PNG avec fond transparent)`,
    curlExample: `curl -X POST http://localhost:8000/api/remove-bg \\
  -H "x-api-key: votre_clé_api" \\
  -F "file=@photo.jpg" \\
  -o result.png`,
  },
  {
    id: 'detect',
    method: 'POST',
    path: '/api/detect-objects',
    title: 'Detect — Détection d\'objets',
    description: 'Détecte et identifie les objets présents dans une image avec leur position et score de confiance.',
    icon: <Search size={20} />,
    color: 'emerald',
    headers: [
      { key: 'x-api-key', value: 'votre_clé_api', description: 'Votre clé API unique' },
      { key: 'Content-Type', value: 'multipart/form-data', description: 'Format de la requête' },
    ],
    body: 'file: Fichier image (PNG, JPG, WEBP) — max 10 Mo',
    responseExample: `{
  "detections": [
    {
      "label": "person",
      "confidence": 0.95,
      "bbox": [120, 50, 380, 450]
    },
    {
      "label": "car",
      "confidence": 0.87,
      "bbox": [400, 200, 600, 350]
    }
  ]
}`,
    curlExample: `curl -X POST http://localhost:8000/api/detect-objects \\
  -H "x-api-key: votre_clé_api" \\
  -F "file=@photo.jpg"`,
  },
];

export default function Docs() {
  const { isAuthenticated } = useAuth();
  const [openEndpoint, setOpenEndpoint] = useState<string>('ocr');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleEndpoint = (id: string) => {
    setOpenEndpoint(openEndpoint === id ? '' : id);
  };

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="docs">
      <div className="docs-header">
        <div className="docs-header-icon">
          <Book size={28} />
        </div>
        <h1>Documentation API</h1>
        <p>
          Tout ce dont vous avez besoin pour intégrer nos services de computer vision
          dans vos applications.
        </p>
      </div>

      {/* Quick Start */}
      <div className="docs-section">
        <h2>
          <Zap size={20} />
          Démarrage rapide
        </h2>

        <div className="quickstart-steps">
          <div className="qs-step">
            <div className="qs-step-num">1</div>
            <div className="qs-step-content">
              <h3>Créez un compte</h3>
              <p>
                {isAuthenticated ? (
                  <>Vous êtes déjà connecté ! ✓</>
                ) : (
                  <>
                    <Link to="/register">Inscrivez-vous gratuitement</Link> pour recevoir
                    votre clé API et 100 crédits.
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="qs-step">
            <div className="qs-step-num">2</div>
            <div className="qs-step-content">
              <h3>Récupérez votre clé API</h3>
              <p>
                Depuis votre <Link to="/dashboard">dashboard</Link>, copiez votre clé API
                unique.
              </p>
            </div>
          </div>

          <div className="qs-step">
            <div className="qs-step-num">3</div>
            <div className="qs-step-content">
              <h3>Faites votre premier appel</h3>
              <p>
                Envoyez une requête HTTP POST avec votre image et votre clé API.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Section */}
      <div className="docs-section">
        <h2>
          <Key size={20} />
          Authentification
        </h2>

        <div className="docs-card">
          <p>
            Toutes les requêtes API doivent inclure votre clé API dans l'en-tête HTTP
            <code>x-api-key</code>.
          </p>

          <div className="docs-code-block">
            <div className="docs-code-header">
              <span>En-tête requis</span>
              <button
                className="copy-btn"
                onClick={() => copyCode('x-api-key: votre_clé_api', 'auth-header')}
              >
                {copiedId === 'auth-header' ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <pre><code>x-api-key: votre_clé_api</code></pre>
          </div>

          <div className="docs-info">
            <p>
              <strong>Système de crédits :</strong> Chaque appel API consomme 1 crédit.
              Les nouveaux comptes reçoivent 100 crédits gratuits.
            </p>
          </div>
        </div>
      </div>

      {/* Endpoints */}
      <div className="docs-section">
        <h2>
          <Book size={20} />
          Endpoints
        </h2>

        <div className="endpoints-list">
          {endpoints.map((ep) => (
            <div key={ep.id} className={`endpoint-card ${openEndpoint === ep.id ? 'open' : ''}`}>
              <button
                className="endpoint-header"
                onClick={() => toggleEndpoint(ep.id)}
              >
                <div className={`endpoint-method method-${ep.color}`}>
                  {ep.method}
                </div>
                <code className="endpoint-path">{ep.path}</code>
                <span className="endpoint-title">{ep.title}</span>
                {openEndpoint === ep.id ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </button>

              {openEndpoint === ep.id && (
                <div className="endpoint-body animate-fade-in">
                  <p className="endpoint-desc">{ep.description}</p>

                  {/* Headers */}
                  <h4>En-têtes</h4>
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Clé</th>
                        <th>Valeur</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ep.headers.map((h, i) => (
                        <tr key={i}>
                          <td><code>{h.key}</code></td>
                          <td><code>{h.value}</code></td>
                          <td>{h.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Body */}
                  <h4>Corps de la requête</h4>
                  <div className="docs-param">{ep.body}</div>

                  {/* cURL Example */}
                  <h4>Exemple cURL</h4>
                  <div className="docs-code-block">
                    <div className="docs-code-header">
                      <span>Terminal</span>
                      <button
                        className="copy-btn"
                        onClick={() => copyCode(ep.curlExample, `curl-${ep.id}`)}
                      >
                        {copiedId === `curl-${ep.id}` ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                    <pre><code>{ep.curlExample}</code></pre>
                  </div>

                  {/* Response */}
                  <h4>Exemple de réponse</h4>
                  <div className="docs-code-block">
                    <div className="docs-code-header">
                      <span>Réponse</span>
                    </div>
                    <pre><code>{ep.responseExample}</code></pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      {!isAuthenticated && (
        <div className="docs-cta">
          <h3>Prêt à essayer ?</h3>
          <p>Créez votre compte et testez les APIs avec 100 crédits gratuits.</p>
          <Link to="/register" className="btn btn-primary btn-md">
            <Zap size={16} />
            Commencer gratuitement
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
