"""Application configuration."""
import os
import secrets
from pathlib import Path


def _load_env_local() -> None:
    """Load key=value pairs from the project root .env.local into os.environ."""
    env_path = Path(__file__).resolve().parent.parent / ".env.local"
    if not env_path.is_file():
        return
    try:
        with env_path.open("r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, value = line.split("=", 1)
                key = key.strip()
                value = value.strip().strip('"').strip("'")
                if key and key not in os.environ:
                    os.environ[key] = value
    except Exception:
        pass


_load_env_local()

# OctoSlave agent endpoint (FastAPI backend from agentic_code)
OCTOSLAVE_URL = os.getenv("OCTOSLAVE_URL", "http://127.0.0.1:7860")

# Authentication: single shared password, read from .env.local.
APP_PASSWORD = os.getenv("APP_PASSWORD", "")

# Flask session signing. A persistent value from the environment is recommended
# for production; otherwise sessions are invalidated on every restart.
SECRET_KEY = os.getenv("SECRET_KEY") or secrets.token_hex(32)

# Where generated reports are stored inside this app
RUNS_DIR = Path(__file__).parent / "runs"
RUNS_DIR.mkdir(parents=True, exist_ok=True)

# Runtime-loaded judge persona profiles (markdown files)
JUDGES_DIR = Path(__file__).parent / "judges"
JUDGES_DIR.mkdir(parents=True, exist_ok=True)

# Length limit for the user reflection text
MAX_WORDS = int(os.getenv("LIFECOMPASS_MAX_WORDS", "1000"))

# Time we wait for the OctoSlave agent to finish before we stop polling (seconds)
MAX_POLL_SECONDS = int(os.getenv("LIFECOMPASS_MAX_POLL_SECONDS", "1800"))
POLL_INTERVAL_SECONDS = int(os.getenv("LIFECOMPASS_POLL_INTERVAL_SECONDS", "3"))
