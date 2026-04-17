import cv2
import numpy as np


def apply_brightness(img: np.ndarray, value: int = 30) -> np.ndarray:
    return cv2.convertScaleAbs(img, alpha=1, beta=value)


def apply_contrast(img: np.ndarray, factor: float = 1.5) -> np.ndarray:
    return cv2.convertScaleAbs(img, alpha=factor, beta=0)


def apply_gamma(img: np.ndarray, gamma: float = 1.0) -> np.ndarray:
    if gamma <= 0:
        gamma = 0.01
    lut = np.array(
        [min(255, int(255 * (i / 255) ** (1.0 / gamma))) for i in range(256)],
        dtype=np.uint8,
    )
    return cv2.LUT(img, lut)


def apply_histogram_eq(img: np.ndarray) -> np.ndarray:
    channels = cv2.split(img)
    equalized = [cv2.equalizeHist(ch) for ch in channels]
    return cv2.merge(equalized)


def apply_sepia(img: np.ndarray) -> np.ndarray:
    kernel = np.array(
        [[0.272, 0.534, 0.131],
         [0.349, 0.686, 0.168],
         [0.393, 0.769, 0.189]],
        dtype=np.float32,
    )
    sepia = cv2.transform(img.astype(np.float32), kernel)
    sepia = np.clip(sepia, 0, 255).astype(np.uint8)
    return sepia
