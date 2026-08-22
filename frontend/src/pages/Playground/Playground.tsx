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
    description: 'Extract text from an image',
    endpoint: 'POST /api/ocr',
    icon: <ScanText size={22} />,
    color: 'violet',
  },
  {
    id: 'remove-bg',
    name: 'Remove BG',
    description: 'Remove the background',
    endpoint: 'POST /api/remove-bg',
    icon: <Eraser size={22} />,
    color: 'cyan',
  },
  {
    id: 'detect',
    name: 'Detection',
    description: 'Detect objects',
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
      setError('Please select an image (PNG, JPG, etc.)');
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('Image must not exceed 10 MB');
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
          const res = await callRemoveBg(file, apiKey);
          setBgResult(URL.createObjectURL(res.blob));
          if (res.credits_restants !== undefined) {
            updateCredits(res.credits_restants);
          } else {
            updateCredits(credits - 1);
          }
          break;
        }
        case 'detect': {
          const res = await callDetect(file, apiKey);
          setDetectResult(res.detections);
          if (res.credits_restants !== undefined) {
            updateCredits(res.credits_restants);
          } else {
            updateCredits(credits - 1);
          }
          break;
        }
      }
    } catch {
      setError('An error occurred. Check your API key and credits.');
    } finally {
      setLoading(false);
    }
  };

  const downloadResult = () => {
    if (bgResult) {
      const a = document.createElement('a');
      a.href = bgResult;
      a.download = 'image-no-bg.png';
      a.click();
    }
  };

  const hasResult = ocrResult || bgResult || detectResult;

  return (
    <div className="playground">
      <div className="playground-header">
        <h1>API Playground</h1>
        <p>Test computer vision services in real-time</p>
        <div className="playground-credits">
          <Zap size={14} />
          <span>{credits} credits remaining</span>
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
            Source Image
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
                Drag and drop an image here
              </p>
              <p className="drop-subtitle">
                or click to browse a file
              </p>
              <span className="drop-formats">PNG, JPG, WEBP — Max 10 MB</span>
            </div>
          ) : (
            <div className="preview-zone">
              <img src={preview} alt="Preview" className="preview-image" />
              <div className="preview-info">
                <span className="preview-name">{file?.name}</span>
                <span className="preview-size">
                  {file && (file.size / 1024).toFixed(1)} KB
                </span>
              </div>
              <button className="preview-remove" onClick={reset}>
                <Trash2 size={16} />
                Change image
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
                Processing...
              </>
            ) : (
              <>
                {services.find(s => s.id === activeService)?.icon}
                Run {services.find(s => s.id === activeService)?.name}
                <span className="cost-badge">-1 credit</span>
              </>
            )}
          </button>
        </div>

        {/* Result Zone */}
        <div className="playground-panel result-panel">
          <h3 className="panel-title">
            <CheckCircle2 size={18} />
            Result
          </h3>

          {!hasResult && !loading && (
            <div className="result-empty">
              <div className="result-empty-icon">
                {services.find(s => s.id === activeService)?.icon}
              </div>
              <p>Results will appear here</p>
              <span>Upload an image and run the service</span>
            </div>
          )}

          {loading && (
            <div className="result-loading">
              <Loader2 size={36} className="spinning" />
              <p>Analyzing...</p>
            </div>
          )}

          {/* OCR Result */}
          {ocrResult && (
            <div className="result-content animate-fade-in">
              <div className="result-badge result-badge-success">
                <CheckCircle2 size={14} />
                Text extracted successfully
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
                Background removed successfully
              </div>
              <div className="bg-result">
                <div className="bg-result-image-wrap">
                  <img src={bgResult} alt="No background result" />
                </div>
                <button className="download-btn" onClick={downloadResult}>
                  <Download size={16} />
                  Download PNG
                </button>
              </div>
            </div>
          )}

          {/* Detection Result */}
          {detectResult && (
            <div className="result-content animate-fade-in">
              <div className="result-badge result-badge-success">
                <CheckCircle2 size={14} />
                {detectResult.length} object(s) detected
              </div>
              <div className="detect-result">
                {detectResult.length === 0 ? (
                  <p className="detect-empty">No objects detected in this image.</p>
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
