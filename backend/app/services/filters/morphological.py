import cv2
import numpy as np


def apply_dilate(img: np.ndarray, size: int = 3) -> np.ndarray:
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (size, size))
    return cv2.dilate(img, kernel)


def apply_erode(img: np.ndarray, size: int = 3) -> np.ndarray:
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (size, size))
    return cv2.erode(img, kernel)


def apply_open(img: np.ndarray, size: int = 3) -> np.ndarray:
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (size, size))
    return cv2.morphologyEx(img, cv2.MORPH_OPEN, kernel)


def apply_close(img: np.ndarray, size: int = 3) -> np.ndarray:
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (size, size))
    return cv2.morphologyEx(img, cv2.MORPH_CLOSE, kernel)
