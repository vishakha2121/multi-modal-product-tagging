from pydantic import BaseModel
from typing import List, Optional

class PredictionRequest(BaseModel):
    product_name: str
    product_description: Optional[str] = None
    # image will be sent as file, not in JSON

class PredictionResponse(BaseModel):
    predicted_tags: List[str]
    confidence_scores: Optional[dict] = None  # tag -> score (if Gemini provides)
    processing_time_ms: float