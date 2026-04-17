import cv2
import numpy as np


def compute_histogram(img: np.ndarray) -> dict:
    channels = cv2.split(img)
    b_hist = cv2.calcHist([channels[0]], [0], None, [256], [0, 256])
    g_hist = cv2.calcHist([channels[1]], [0], None, [256], [0, 256])
    r_hist = cv2.calcHist([channels[2]], [0], None, [256], [0, 256])

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    l_hist = cv2.calcHist([gray], [0], None, [256], [0, 256])

    return {
        "r": [int(v[0]) for v in r_hist],
        "g": [int(v[0]) for v in g_hist],
        "b": [int(v[0]) for v in b_hist],
        "luminance": [int(v[0]) for v in l_hist],
    }
