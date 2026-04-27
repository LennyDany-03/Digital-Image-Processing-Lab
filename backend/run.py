import os
from pathlib import Path

import uvicorn

if __name__ == "__main__":
    app_path = "app.main:app" if Path("app").is_dir() else "backend.app.main:app"
    uvicorn.run(
        app_path,
        host="0.0.0.0",
        port=int(os.getenv("PORT", "8000")),
        reload=os.getenv("UVICORN_RELOAD", "").lower() in {"1", "true", "yes"},
    )
