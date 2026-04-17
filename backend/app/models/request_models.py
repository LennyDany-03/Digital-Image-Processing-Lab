from pydantic import BaseModel
from typing import Any


class ProcessRequest(BaseModel):
    image_url: str
    filter_name: str
    params: dict[str, Any] = {}


class HistogramRequest(BaseModel):
    image_url: str
