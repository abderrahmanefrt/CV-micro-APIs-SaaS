const API_BASE = 'http://localhost:8000';

export interface RegisterResponse {
  email: string;
  api_key: string;
}

export interface OcrResponse {
  texte_extrait: string;
  credits_restants: number;
}

export interface DetectionResult {
  label: string;
  confidence: number;
  bbox: number[];
}

export interface DetectResponse {
  detections: DetectionResult[];
}

export async function registerUser(email: string, password: string): Promise<RegisterResponse> {
  const res = await fetch(`${API_BASE}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Erreur inconnue' }));
    throw new Error(err.detail || 'Erreur lors de l\'inscription');
  }
  return res.json();
}

export async function loginUser(email: string, password: string): Promise<RegisterResponse> {
  const res = await fetch(`${API_BASE}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Erreur inconnue' }));
    throw new Error(err.detail || 'Identifiants incorrects');
  }
  return res.json();
}

export async function callOcr(file: File, apiKey: string): Promise<OcrResponse> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API_BASE}/api/ocr`, {
    method: 'POST',
    headers: { 'x-api-key': apiKey },
    body: formData,
  });
  if (!res.ok) throw new Error('Erreur OCR');
  return res.json();
}

export async function callRemoveBg(file: File, apiKey: string): Promise<Blob> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API_BASE}/api/remove-bg`, {
    method: 'POST',
    headers: { 'x-api-key': apiKey },
    body: formData,
  });
  if (!res.ok) throw new Error('Erreur Remove BG');
  return res.blob();
}

export async function callDetect(file: File, apiKey: string): Promise<DetectResponse> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API_BASE}/api/detect-objects`, {
    method: 'POST',
    headers: { 'x-api-key': apiKey },
    body: formData,
  });
  if (!res.ok) throw new Error('Erreur détection');
  return res.json();
}
