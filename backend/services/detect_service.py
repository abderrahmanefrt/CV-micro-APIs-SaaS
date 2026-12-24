from ultralytics import YOLO
from PIL import Image
import io

modele = YOLO("yolov8n.pt")

def detecter_objets(image_bytes: bytes) -> list:
    image = Image.open(io.BytesIO(image_bytes))
    resultats = modele(image)
    
    detections = []
    for resultat in resultats:
        for box in resultat.boxes:
            classe = modele.names[int(box.cls[0])]
            confiance = float(box.conf[0])
            detections.append({
                "label": classe,
                "confidence": round(confiance, 2),
                # [x1, y1, x2, y2] en pixels
                "bbox": [round(v) for v in box.xyxy[0].tolist()],
            })
    
    return detections