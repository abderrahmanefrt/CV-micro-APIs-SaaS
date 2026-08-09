import { useState, useRef, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { callOcr, callRemoveBg, callDetect } from '../../services/api';
import type { DetectionResult } from '../../services/api';
import {
  ScanText, Eraser, Search, Upload, Image as ImageIcon,
  Loader2, Download, Trash2, Zap, CheckCircle2, AlertCircle
} from 'lucide-react';
import './Playground.css';

type ServiceType = 'ocr' | 'remove-bg' | 'detect';

interface ServiceInfo {
  id: ServiceType;
  name: string;
  description: string;
  endpoint: string;
  icon: React.ReactNode;
  color: string;
}

const services: ServiceInfo[] = [
  {
    id: 'ocr',
    name: 'OCR',
    description: 'Extraire le texte d\'une image',
    endpoint: 'POST /api/ocr',
    icon: <ScanText size={22} />,
    color: 'violet',
  },
  {
    id: 'remove-bg',
    name: 'Remove BG',
    description: 'Supprimer l\'arrière-plan',
    endpoint: 'POST /api/remove-bg',
    icon: <Eraser size={22} />,
    color: 'cyan',
  },
  {
    id: 'detect',
    name: 'Détection',
    description: 'Détecter les objets',
    endpoint: 'POST /api/detect-objects',
    icon: <Search size={22} />,
    color: 'emerald',
  },
];

export default function Playground() {
  const { apiKey, credits, updateCredits } = useAuth();
  const [activeService, setActiveService] = useState<ServiceType>('ocr');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Results
  const [ocrResult, setOcrResult] = useState<string | null>(null);
  const [bgResult, setBgResult] = useState<string | null>(null);
  const [detectResult, setDetectResult] = useState<DetectionResult[] | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  const reset = () => {
    setFile(null);
    setPreview(null);
    setOcrResult(null);
    setBgResult(null);
    setDetectResult(null);
    setError('');
  };

  const handleFileSelect = (selectedFile: File) => {
    if (!selectedFile.type.startsWith('image/')) {
      setError('Veuillez sélectionner une image (PNG, JPG, etc.)');
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('L\'image ne doit pas dépasser 10 Mo');
      return;
    }
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setOcrResult(null);
    setBgResult(null);
    setDetectResult(null);
    setError('');
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dropRef.current?.classList.remove('drag-over');
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFileSelect(droppedFile);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    dropRef.current?.classList.add('drag-over');
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    dropRef.current?.classList.remove('drag-over');
  }, []);

  const handleSubmit = async () => {
    if (!file || !apiKey) return;
    setLoading(true);
    setError('');
    setOcrResult(null);
    setBgResult(null);
    setDetectResult(null);

    try {
      switch (activeService) {
        case 'ocr': {
          const res = await callOcr(file, apiKey);
          setOcrResult(res.texte_extrait);
          updateCredits(res.credits_restants);
          break;
        }
        case 'remove-bg': {
          const blob = await callRemoveBg(file, apiKey);
          setBgResult(URL.createObjectURL(blob));
          updateCredits(credits - 1);
          break;
        }
        case 'detect': {
          const res = await callDetect(file, apiKey);
          setDetectResult(res.detections);
          updateCredits(credits - 1);
          break;
        }
      }
    } catch {
      setError('Une erreur est survenue. Vérifiez votre clé API et vos crédits.');
    } finally {
      setLoading(false);
    }
  };

  const downloadResult = () => {
    if (bgResult) {
      const a = document.createElement('a');
      a.href = bgResult;
      a.download = 'image-sans-fond.png';
      a.click();
    }
  };

  const hasResult = ocrResult || bgResult || detectResult;

  return (
    <div className="playground">
      <div className="playground-header">
        <h1>API Playground</h1>
        <p>Testez les services de computer vision en temps réel</p>
        <div className="playground-credits">
          <Zap size={14} />
          <span>{credits} crédits restants</span>
        </div>
      </div>

      {/* Service Tabs */}
      <div className="service-tabs">
        {services.map((s) => (
          <button
            key={s.id}
            className={`service-tab ${activeService === s.id ? 'active' : ''} tab-${s.color}`}
            onClick={() => { setActiveService(s.id); reset(); }}
          >
            {s.icon}
            <div className="tab-text">
              <span className="tab-name">{s.name}</span>
              <span className="tab-desc">{s.description}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="playground-body">
        {/* Upload Zone */}
        <div className="playground-panel">
          <h3 className="panel-title">
            <ImageIcon size={18} />
            Image source
          </h3>

          {!preview ? (
            <div
              ref={dropRef}
              className="drop-zone"
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <div className="drop-icon">
                <Upload size={32} />
              </div>
              <p className="drop-title">
                Glissez-déposez une image ici
              </p>
              <p className="drop-subtitle">
                ou cliquez pour sélectionner un fichier
              </p>
              <span className="drop-formats">PNG, JPG, WEBP — Max 10 Mo</span>
            </div>
          ) : (
            <div className="preview-zone">
              <img src={preview} alt="Preview" className="preview-image" />
              <div className="preview-info">
                <span className="preview-name">{file?.name}</span>
                <span className="preview-size">
                  {file && (file.size / 1024).toFixed(1)} Ko
                </span>
              </div>
              <button className="preview-remove" onClick={reset}>
                <Trash2 size={16} />
                Changer d'image
              </button>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden-input"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFileSelect(f);
            }}
          />

          {error && (
            <div className="playground-error">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <button
            className="submit-btn"
            onClick={handleSubmit}
            disabled={!file || loading || credits <= 0}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="spinning" />
                Traitement en cours...
              </>
            ) : (
              <>
                {services.find(s => s.id === activeService)?.icon}
                Lancer {services.find(s => s.id === activeService)?.name}
                <span className="cost-badge">-1 crédit</span>
              </>
            )}
          </button>
        </div>

        {/* Result Zone */}
        <div className="playground-panel result-panel">
          <h3 className="panel-title">
            <CheckCircle2 size={18} />
            Résultat
          </h3>

          {!hasResult && !loading && (
            <div className="result-empty">
              <div className="result-empty-icon">
                {services.find(s => s.id === activeService)?.icon}
              </div>
              <p>Les résultats apparaîtront ici</p>
              <span>Uploadez une image et lancez le traitement</span>
            </div>
          )}

          {loading && (
            <div className="result-loading">
              <Loader2 size={36} className="spinning" />
              <p>Analyse en cours...</p>
            </div>
          )}

          {/* OCR Result */}
          {ocrResult && (
            <div className="result-content animate-fade-in">
              <div className="result-badge result-badge-success">
                <CheckCircle2 size={14} />
                Texte extrait avec succès
              </div>
              <div className="ocr-result">
                <pre>{ocrResult}</pre>
              </div>
            </div>
          )}

          {/* Remove BG Result */}
          {bgResult && (
            <div className="result-content animate-fade-in">
              <div className="result-badge result-badge-success">
                <CheckCircle2 size={14} />
                Fond supprimé avec succès
              </div>
              <div className="bg-result">
                <div className="bg-result-image-wrap">
                  <img src={bgResult} alt="Résultat sans fond" />
                </div>
                <button className="download-btn" onClick={downloadResult}>
                  <Download size={16} />
                  Télécharger le PNG
                </button>
              </div>
            </div>
          )}

          {/* Detection Result */}
          {detectResult && (
            <div className="result-content animate-fade-in">
              <div className="result-badge result-badge-success">
                <CheckCircle2 size={14} />
                {detectResult.length} objet(s) détecté(s)
              </div>
              <div className="detect-result">
                {detectResult.length === 0 ? (
                  <p className="detect-empty">Aucun objet détecté dans cette image.</p>
                ) : (
                  <div className="detect-list">
                    {detectResult.map((d, i) => (
                      <div key={i} className="detect-item">
                        <div className="detect-label">{d.label}</div>
                        <div className="detect-confidence">
                          <div className="confidence-bar">
                            <div
                              className="confidence-fill"
                              style={{ width: `${(d.confidence * 100).toFixed(0)}%` }}
                            />
                          </div>
                          <span className="confidence-value">
                            {(d.confidence * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
