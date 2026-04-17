import cv2
import numpy as np


def apply_gaussian_blur(img: np.ndarray, radius: int = 2) -> np.ndarray:
    ksize = 2 * radius + 1
    return cv2.GaussianBlur(img, (ksize, ksize), 0)


def apply_box_blur(img: np.ndarray, radius: int = 3) -> np.ndarray:
    ksize = 2 * radius + 1
    return cv2.blur(img, (ksize, ksize))


def apply_sharpen(img: np.ndarray, strength: float = 1.5) -> np.ndarray:
    blurred = cv2.GaussianBlur(img, (5, 5), 0)
    sharpened = cv2.addWeighted(img, 1 + strength, blurred, -strength, 0)
    return sharpened


def apply_emboss(img: np.ndarray) -> np.ndarray:
    kernel = np.array(
        [[-2, -1, 0],
         [-1,  0, 1],
         [ 0,  1, 2]],
        dtype=np.float32,
    )
    embossed = cv2.filter2D(img, -1, kernel) + 128
    return np.clip(embossed, 0, 255).astype(np.uint8)
