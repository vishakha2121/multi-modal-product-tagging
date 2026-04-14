from pydantic import BaseModel
from typing import List

class PredictionSchema(BaseModel):
    tags: List[str]