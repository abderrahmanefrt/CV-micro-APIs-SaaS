import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Book, ScanText, Eraser, Search, Key, ChevronDown, ChevronRight,
  Copy, Check, Zap, ArrowRight, Server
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
    title: 'OCR — Text Extraction',
    description: 'Extracts text contained in an image. Supports documents, photos, screenshots, and more.',
    icon: <ScanText size={20} />,
    color: 'violet',
    headers: [
      { key: 'x-api-key', value: 'your_api_key', description: 'Your unique API key' },
      { key: 'Content-Type', value: 'multipart/form-data', description: 'Request format' },
    ],
    body: 'file: Image file (PNG, JPG, WEBP) — max 10 MB',
    responseExample: `{
  "extracted_text": "Hello world!\\nThis is an extracted text...",
  "credits_restants": 99
}`,
    curlExample: `curl -X POST http://localhost:8000/api/ocr \\
  -H "x-api-key: your_api_key" \\
  -F "file=@image.png"`,
  },
  {
    id: 'remove-bg',
    method: 'POST',
    path: '/api/remove-bg',
    title: 'Remove BG — Background Removal',
    description: 'Automatically removes the background of an image and returns a PNG with a transparent background.',
    icon: <Eraser size={20} />,
    color: 'cyan',
    headers: [
      { key: 'x-api-key', value: 'your_api_key', description: 'Your unique API key' },
      { key: 'Content-Type', value: 'multipart/form-data', description: 'Request format' },
    ],
    body: 'file: Image file (PNG, JPG, WEBP) — max 10 MB',
    responseExample: `Binary response: image/png
(PNG image with transparent background)`,
    curlExample: `curl -X POST http://localhost:8000/api/remove-bg \\
  -H "x-api-key: your_api_key" \\
  -F "file=@photo.jpg" \\
  -o result.png`,
  },
  {
    id: 'detect',
    method: 'POST',
    path: '/api/detect-objects',
    title: 'Detect — Object Detection',
    description: 'Detects and identifies objects present in an image along with their bounding boxes and confidence scores.',
    icon: <Search size={20} />,
    color: 'emerald',
    headers: [
      { key: 'x-api-key', value: 'your_api_key', description: 'Your unique API key' },
      { key: 'Content-Type', value: 'multipart/form-data', description: 'Request format' },
    ],
    body: 'file: Image file (PNG, JPG, WEBP) — max 10 MB',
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
  ],
  "credits_restants": 99
}`,
    curlExample: `curl -X POST http://localhost:8000/api/detect-objects \\
  -H "x-api-key: your_api_key" \\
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
          <Server size={28} />
        </div>
        <h1>API Documentation</h1>
        <p>
          Everything you need to integrate our computer vision services
          into your applications.
        </p>
      </div>

      {/* Quick Start */}
      <div className="docs-section">
        <h2>
          <Zap size={20} />
          Quick Start
        </h2>

        <div className="quickstart-steps">
          <div className="qs-step">
            <div className="qs-step-num">1</div>
            <div className="qs-step-content">
              <h3>Create an account</h3>
              <p>
                {isAuthenticated ? (
                  <>You are already logged in! ✓</>
                ) : (
                  <>
                    <Link to="/register">Sign up for free</Link> to receive
                    your API key and 100 free credits.
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="qs-step">
            <div className="qs-step-num">2</div>
            <div className="qs-step-content">
              <h3>Get your API key</h3>
              <p>
                From your <Link to="/dashboard">dashboard</Link>, copy your unique API key.
              </p>
            </div>
          </div>

          <div className="qs-step">
            <div className="qs-step-num">3</div>
            <div className="qs-step-content">
              <h3>Make your first call</h3>
              <p>
                Send an HTTP POST request with your image and your API key.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Section */}
      <div className="docs-section">
        <h2>
          <Key size={20} />
          Authentication
        </h2>

        <div className="docs-card">
          <p>
            All API requests must include your API key in the HTTP header
            <code>x-api-key</code>.
          </p>

          <div className="docs-code-block">
            <div className="docs-code-header">
              <span>Required Header</span>
              <button
                className="copy-btn"
                onClick={() => copyCode('x-api-key: your_api_key', 'auth-header')}
              >
                {copiedId === 'auth-header' ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <pre><code>x-api-key: your_api_key</code></pre>
          </div>

          <div className="docs-info">
            <p>
              <strong>Credit System:</strong> Each API call consumes 1 credit.
              New accounts receive 100 free credits.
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
                  <h4>Headers</h4>
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Key</th>
                        <th>Value</th>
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
                  <h4>Request Body</h4>
                  <div className="docs-param">{ep.body}</div>

                  {/* cURL Example */}
                  <h4>cURL Example</h4>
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
                  <h4>Response Example</h4>
                  <div className="docs-code-block">
                    <div className="docs-code-header">
                      <span>Response</span>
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
          <h3>Ready to begin?</h3>
          <p>Create your account and test our APIs with 100 free credits.</p>
          <Link to="/register" className="btn btn-primary btn-md">
            <Zap size={16} />
            Start for free
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
