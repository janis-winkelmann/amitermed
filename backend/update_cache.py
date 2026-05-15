from supabase import create_client, Client
import time

url = "-"
key = "-"
supabase: Client = create_client(url, key)

def update_cached_values():
    users = supabase.table("Users").select("*").execute().data
    links = supabase.table("Links").select("*").execute().data
    views = 0
    for link in links:
        views = views + link["views"]

    supabase.table("Cached").update([{"global_users": len(users), "global_links": len(links), "global_views": views}]).eq("id", 1).execute()


def main():
    while True:
        update_cached_values()
        time.sleep(300)

if __name__ == "__main__":
    main()