import os
from supabase import create_client, Client

_client: Client | None = None


def get_client() -> Client:
    global _client
    if _client is None:
        url = os.environ["SUPABASE_URL"]
        key = os.environ["SUPABASE_SERVICE_KEY"]
        _client = create_client(url, key)
    return _client


def upload_to_storage(bucket: str, path: str, file_bytes: bytes) -> str:
    client = get_client()
    client.storage.from_(bucket).upload(
        path,
        file_bytes,
        {"content-type": "image/jpeg", "upsert": "true"},
    )
    result = client.storage.from_(bucket).get_public_url(path)
    return result


def insert_processed_record(data: dict) -> dict:
    client = get_client()
    response = client.table("processed_images").insert(data).execute()
    return response.data[0]


def fetch_history() -> list:
    client = get_client()
    response = (
        client.table("history_view")
        .select("*")
        .order("created_at", desc=True)
        .execute()
    )
    return response.data
