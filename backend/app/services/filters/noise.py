import cv2
import numpy as np


def apply_salt_pepper(img: np.ndarray, density: int = 5) -> np.ndarray:
    result = img.copy()
    total_pixels = img.shape[0] * img.shape[1]
    num_noise = int(total_pixels * density / 100)

    coords = [
        np.random.randint(0, dim, num_noise)
        for dim in (img.shape[0], img.shape[1])
    ]
    result[coords[0], coords[1]] = 255

    coords = [
        np.random.randint(0, dim, num_noise)
        for dim in (img.shape[0], img.shape[1])
    ]
    result[coords[0], coords[1]] = 0

    return result


def apply_median(img: np.ndarray, radius: int = 1) -> np.ndarray:
    ksize = 2 * radius + 1
    return cv2.medianBlur(img, ksize)
