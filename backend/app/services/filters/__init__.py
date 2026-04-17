from app.services.filters.basic import apply_grayscale, apply_invert, apply_threshold
from app.services.filters.enhancement import (
    apply_brightness,
    apply_contrast,
    apply_gamma,
    apply_histogram_eq,
    apply_sepia,
)
from app.services.filters.spatial import (
    apply_gaussian_blur,
    apply_box_blur,
    apply_sharpen,
    apply_emboss,
)
from app.services.filters.edge import (
    apply_sobel,
    apply_prewitt,
    apply_laplacian,
    apply_canny,
)
from app.services.filters.noise import apply_salt_pepper, apply_median
from app.services.filters.morphological import (
    apply_dilate,
    apply_erode,
    apply_open,
    apply_close,
)

FILTER_MAP = {
    "grayscale": apply_grayscale,
    "invert": apply_invert,
    "threshold": apply_threshold,
    "brightness": apply_brightness,
    "contrast": apply_contrast,
    "gamma": apply_gamma,
    "histogram_eq": apply_histogram_eq,
    "sepia": apply_sepia,
    "gaussian_blur": apply_gaussian_blur,
    "box_blur": apply_box_blur,
    "sharpen": apply_sharpen,
    "emboss": apply_emboss,
    "sobel": apply_sobel,
    "prewitt": apply_prewitt,
    "laplacian": apply_laplacian,
    "canny": apply_canny,
    "salt_pepper": apply_salt_pepper,
    "median": apply_median,
    "dilate": apply_dilate,
    "erode": apply_erode,
    "open": apply_open,
    "close": apply_close,
}
