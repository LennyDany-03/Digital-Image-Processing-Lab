from fastapi import APIRouter, HTTPException
from app.models.request_models import ProcessRequest
from app.models.response_models import ProcessResponse
from app.services.image_service import process_image

router = APIRouter()


@router.post("/process", response_model=ProcessResponse)
def process_endpoint(request: ProcessRequest) -> ProcessResponse:
    try:
        return process_image(request)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Processing failed: {str(e)}")
