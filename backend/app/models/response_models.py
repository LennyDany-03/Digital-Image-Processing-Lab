from pydantic import BaseModel
from typing import Any


class ProcessResponse(BaseModel):
    processed_url: str
    filter_name: str
    mean_val: float
    std_dev: float
    min_val: float
    max_val: float
    histogram_data: dict[str, Any]
    original_id: str
    processed_id: str


class HistogramResponse(BaseModel):
    r: list[int]
    g: list[int]
    b: list[int]
    luminance: list[int]


class HistoryResponse(BaseModel):
    items: list[dict[str, Any]]
