import uuid
from app.models.request_models import ProcessRequest
from app.models.response_models import ProcessResponse
from app.utils.image_utils import url_to_numpy, numpy_to_bytes, get_image_stats
from app.services.filters import FILTER_MAP
from app.services.histogram_service import compute_histogram
from app.services.supabase_service import upload_to_storage, insert_processed_record


def process_image(request: ProcessRequest) -> ProcessResponse:
    if request.filter_name not in FILTER_MAP:
        raise ValueError(f"Unknown filter: {request.filter_name}")

    img = url_to_numpy(request.image_url)

    original_id = request.params.pop("original_id", "")

    filter_fn = FILTER_MAP[request.filter_name]
    processed = filter_fn(img, **request.params) if request.params else filter_fn(img)

    stats = get_image_stats(processed)
    histogram = compute_histogram(processed)
    img_bytes = numpy_to_bytes(processed)

    file_path = f"{uuid.uuid4()}/{request.filter_name}.jpg"
    public_url = upload_to_storage("processed", file_path, img_bytes)

    record = insert_processed_record(
        {
            "original_id": original_id,
            "filter_name": request.filter_name,
            "filter_params": request.params,
            "bucket_path": file_path,
            "public_url": public_url,
            "mean_val": stats["mean_val"],
            "std_dev": stats["std_dev"],
            "min_val": stats["min_val"],
            "max_val": stats["max_val"],
            "histogram_data": histogram,
        }
    )

    return ProcessResponse(
        processed_url=public_url,
        filter_name=request.filter_name,
        mean_val=stats["mean_val"],
        std_dev=stats["std_dev"],
        min_val=stats["min_val"],
        max_val=stats["max_val"],
        histogram_data=histogram,
        original_id=original_id,
        processed_id=record["id"],
    )
