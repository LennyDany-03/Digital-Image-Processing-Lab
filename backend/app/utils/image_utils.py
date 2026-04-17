import cv2
import numpy as np
import requests


def url_to_numpy(url: str) -> np.ndarray:
    response = requests.get(url, timeout=30)
    response.raise_for_status()
    arr = np.frombuffer(response.content, dtype=np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError(f"Failed to decode image from URL: {url}")
    return img


def numpy_to_bytes(img: np.ndarray) -> bytes:
    success, buffer = cv2.imencode(".jpg", img, [cv2.IMWRITE_JPEG_QUALITY, 95])
    if not success:
        raise ValueError("Failed to encode image to JPEG bytes")
    return buffer.tobytes()


def get_image_stats(img: np.ndarray) -> dict:
    if len(img.shape) == 3:
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    else:
        gray = img
    gray_float = gray.astype(np.float64)
    return {
        "mean_val": float(np.mean(gray_float)),
        "std_dev": float(np.std(gray_float)),
        "min_val": float(np.min(gray_float)),
        "max_val": float(np.max(gray_float)),
    }
