from fastapi import APIRouter, HTTPException
from app.models.request_models import HistogramRequest
from app.models.response_models import HistogramResponse
from app.utils.image_utils import url_to_numpy
from app.services.histogram_service import compute_histogram

router = APIRouter()


@router.post("/histogram", response_model=HistogramResponse)
def histogram_endpoint(request: HistogramRequest) -> HistogramResponse:
    try:
        img = url_to_numpy(request.image_url)
        data = compute_histogram(img)
        return HistogramResponse(**data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Histogram computation failed: {str(e)}")
