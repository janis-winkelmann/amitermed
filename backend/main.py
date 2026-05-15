from supabase import create_client, Client
import secrets
import jwt, threading
from flask import Flask, request, jsonify, redirect
import random, httpx, time

url = "-"
key = "-"
supabase: Client = create_client(url, key)
app = Flask(__name__)
JWT_SECRET: str = "-"
API_VERSION = "v1"
API_KEY = "-"
SUPPORTED_PLATFORMS = ["discord", "github", "telegram", "twitch", "instagram", "twitter"]

class Util:
    @staticmethod
    def update_views(url_id, views):
        supabase.table("Links").update({ "views": views }).eq("url_id", url_id).execute()

    @staticmethod
    def validate_token(token):
        try:
            payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"], audience="authenticated")
            return payload
        except jwt.ExpiredSignatureError:
            return None
        except jwt.InvalidTokenError:
            return None

    @staticmethod 
    def create_link(platform, username, user_id, uuid):
        while True:
            url_id = str(secrets.token_urlsafe(4))
            response = supabase.table("Links").select("*").eq("url_id", url_id).execute()
            if not response.data:
                break

        supabase.table("Links").insert([{ "url_id": url_id, "platform": platform, "username": username, "uuid": uuid, "user_id": user_id, "views": 0, "copy_username_clicks": 0, "open_profile_clicks": 0 }]).execute()

        return url_id
    

@app.route(f"/", methods=["GET"])
def index():
    return redirect("https://amitermed.com", code=302)

@app.route(f"/{API_VERSION}/tmtry/cuc", methods=["POST"])
def telemetry_copy_username_click():
    """Telemetry endpoint for copy username click

    Method: POST
    
    Payload:
    {
        "url_id": "url_id"
    }
    """

    data = request.json

    if not all(key in data for key in ["url_id"]):
        return jsonify({"error": 1, "msg": "Invalid payload"}), 400
    
    url_id = data["url_id"]

    response = supabase.table("Links").select("*").eq("url_id", url_id).execute()
    db_link = response.data[0] if response.data else None

    if not db_link:
        return jsonify({"error": 1, "msg": "Url ID not found"}), 404
    
    supabase.table("Links").update({ "copy_username_clicks": db_link["copy_username_clicks"] + 1 }).eq("url_id", url_id).execute()

    return jsonify({"error": 0, "msg": "Success"}), 200

@app.route(f"/{API_VERSION}/tmtry/opc", methods=["POST"])
def Telemetry_open_profile_click():
    """Telemetry endpoint for open profile click

    Method: POST
    
    Payload:
    {
        "url_id": "url_id"
    }
    """

    data = request.json

    if not all(key in data for key in ["url_id"]):
        return jsonify({"error": 1, "msg": "Invalid payload"}), 400
    
    url_id = data["url_id"]

    response = supabase.table("Links").select("*").eq("url_id", url_id).execute()
    db_link = response.data[0] if response.data else None

    if not db_link:
        return jsonify({"error": 1, "msg": "Url ID not found"}), 404
    
    supabase.table("Links").update({ "open_profile_clicks": db_link["open_profile_clicks"] + 1 }).eq("url_id", url_id).execute()

    return jsonify({"error": 0, "msg": "Success"}), 200

@app.route(f"/{API_VERSION}/user/statistics", methods=["GET"])
def statistics():
    """Returns statistics

    Method: GET
    """

    token = request.headers.get("Authorization")
    if not token:
        return jsonify({"error": 1, "msg": "Token not passed"}), 400

    payload = Util.validate_token(token)
    if not payload:
        return jsonify({"error": 1, "msg": "Invalid token"}), 400

    personal_statistics = []

    db_user = supabase.table("Users").select("*").eq("uuid", payload["sub"]).execute()

    if not db_user.data:
        active_usernames = {}
        for current_platform in SUPPORTED_PLATFORMS:
            active_usernames[current_platform] = {
                "username": None,
                "url_id": None,
                "user_id": None
            }

        supabase.table("Users").insert([{ "uuid": payload["sub"], "active_usernames": active_usernames }]).execute()

    db_links = supabase.table("Links").select("*").eq("uuid", payload["sub"]).execute()
    db_links = db_links.data if db_links.data else None

    if db_links:
        for db_link in db_links:
            platform = db_link["platform"]
            username = db_link["username"]
            views = db_link["views"]
            copy_username_clicks = db_link["copy_username_clicks"]
            open_profile_clicks = db_link["open_profile_clicks"]
            
            db_user_active_url_id = db_user.data[0]["active_usernames"][platform]["url_id"]
            if db_user_active_url_id == db_link["url_id"]:
                active = True
            else:
                active = False

            url_id = db_link["url_id"]
            personal_statistics.append({
                "platform": platform,
                "username": username,
                "views": views,
                "active": active,
                "url_id": url_id,	
                "copy_username_clicks": copy_username_clicks,
                "open_profile_clicks": open_profile_clicks
            })

    global_info = supabase.table("Cached").select("*").eq("id", 1).execute()

    return jsonify({"error": 0, "msg": "Success", "data": {
        "global_users": global_info.data[0]["global_users"],
        "global_links": global_info.data[0]["global_links"],
        "global_views": global_info.data[0]["global_views"],
        "own_links": personal_statistics
    }}), 200

@app.route(f"/{API_VERSION}/user/info", methods=["GET"])
def user_info():
    """Returns user info

    Method: GET
    """

    token = request.headers.get("Authorization")
    if not token:
        return jsonify({"error": 1, "msg": "Token not passed"}), 400

    payload = Util.validate_token(token)
    if not payload:
        return jsonify({"error": 1, "msg": "Invalid token"}), 400
    
    user_info = payload["user_metadata"]
    return jsonify({"error": 0, "msg": "Success", "data": user_info}), 200

@app.route(f"/{API_VERSION}/user/usernames", methods=["GET"])
def get_usernames():
    """Returns active usernames with their respective url_ids
    
    Method: GET
    """

    token = request.headers.get("Authorization")
    if not token:
        return jsonify({"error": 1, "msg": "Token not passed"}), 400

    payload = Util.validate_token(token)
    if not payload:
        return jsonify({"error": 1, "msg": "Invalid token"}), 400
    
    response = supabase.table("Users").select("*").eq("uuid", payload["sub"]).execute()
    db_user = response.data[0] if response.data else None

    if not db_user:
        active_usernames = {}
        for current_platform in SUPPORTED_PLATFORMS:
            active_usernames[current_platform] = {
                "username": None,
                "url_id": None,
                "user_id": None
            }

        supabase.table("Users").insert([{ "uuid": payload["sub"], "active_usernames": active_usernames }]).execute()

        return jsonify({"error": 0, "msg": "Success", "data": {}}), 200

    platforms = db_user.get("active_usernames", {})
    for platform in list(platforms): 
        if platforms[platform]["username"] is None:
            del platforms[platform]

    return jsonify({"error": 0, "msg": "Success", "data": platforms}), 200

@app.route(f"/{API_VERSION}/user/username", methods=["PATCH"])
def update_username():
    """Updates username

    Method: PATCH
    
    Payload:
    {
        "platform": "discord" / "github" / "telegram",
        "username": "username123",
    }
    """

    data = request.json

    if not all(key in data for key in ["platform", "username"]):
        return jsonify({"error": 1, "msg": "Invalid payload"}), 400
    
    platform = data["platform"]
    username = data["username"]
    token = request.headers.get("Authorization")
    if not token:
        return jsonify({"error": 1, "msg": "Token not passed"}), 400

    payload = Util.validate_token(token)
    if not payload:
        return jsonify({"error": 1, "msg": "Invalid token"}), 400
    
    if platform not in SUPPORTED_PLATFORMS:
        return jsonify({"error": 1, "msg": "Unsupported platform"}), 400

    if len(username) > 150:
        return jsonify({"error": 1, "msg": "Username is too long"}), 400

    response = supabase.table("Users").select("*").eq("uuid", payload["sub"]).execute()
    db_user = response.data[0] if response.data else None

    user_id = None

    if platform == "discord":
        discord_id = None
        username = username.lower()

        if len(username) > 32:
            return jsonify({"error": 1, "msg": "Discord username is too long"}), 400
        elif len(username) < 2:
            return jsonify({"error": 1, "msg": "Discord username is too short"}), 400

        headers = {
            'authority': 'discord.com',
            'accept': '*/*',
            'accept-language': 'en-US,en;q=0.9',
            'authorization': '-',
            'referer': 'https://discord.com/channels/1120711931670577203/1145781729576091759',
            'sec-ch-ua': '"Not A(Brand";v="99", "Brave";v="121", "Chromium";v="121"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-origin',
            'sec-gpc': '1',
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
            'x-debug-options': 'bugReporterEnabled',
            'x-discord-locale': 'en-US',
            'x-discord-timezone': 'Europe/Berlin',
            'x-super-properties': 'eyJvcyI6IldpbmRvd3MiLCJicm93c2VyIjoiQ2hyb21lIiwiZGV2aWNlIjoiIiwic3lzdGVtX2xvY2FsZSI6ImRlLURFIiwiYnJvd3Nlcl91c2VyX2FnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzEyMS4wLjAuMCBTYWZhcmkvNTM3LjM2ICAgICIsImJyb3dzZXJfdmVyc2lvbiI6IjEyMS4wLjAuMCIsIm9zX3ZlcnNpb24iOiIxMCIsInJlZmVycmVyIjoiIiwicmVmZXJyaW5nX2RvbWFpbiI6IiIsInJlZmVycmVyX2N1cnJlbnQiOiIiLCJyZWZlcnJpbmdfZG9tYWluX2N1cnJlbnQiOiIiLCJyZWxlYXNlX2NoYW5uZWwiOiJzdGFibGUiLCJjbGllbnRfYnVpbGRfbnVtYmVyIjoyNjE3MjYsImNsaWVudF9ldmVudF9zb3VyY2UiOm51bGx9',
        }

        for _ in range(3):
            try:
                r = httpx.get(
                    f'https://discord.com/api/v9/users/username/{username}',
                    headers=headers,
                )


                if r.status_code == 400:
                    return jsonify({"error": 1, "msg": "Make sure the Discord username is valid, and that you have friend requests from \"Everyone\" enabled."}), 400
                else:
                    discord_id = r.json()["id"]
                    break

            except:
                pass

        if not discord_id:
            return jsonify({"error": 1, "msg": "Failed to resolve Discord username"}), 404
        
        user_id = discord_id

    url_id = Util.create_link(platform, username, user_id, payload["sub"])

    if not db_user:
        active_usernames = {}
        for current_platform in SUPPORTED_PLATFORMS:
            active_usernames[current_platform] = {
                "username": username if current_platform == platform else None,
                "url_id": url_id if current_platform == platform else None,
                "user_id": user_id if current_platform == platform else None
            }

        supabase.table("Users").insert([{ "uuid": payload["sub"], "active_usernames": active_usernames }]).execute()
    else:
        active_usernames = db_user["active_usernames"]
        if not active_usernames.get(platform, None):
            if platform in SUPPORTED_PLATFORMS:
                active_usernames[platform] = {
                    "username": username,
                    "url_id": url_id,
                    "user_id": user_id
                }

        active_usernames[platform]["username"] = username
        active_usernames[platform]["url_id"] = url_id
        active_usernames[platform]["user_id"] = user_id
        supabase.table("Users").update({ "active_usernames": active_usernames }).eq("uuid", payload["sub"]).execute()

    return jsonify({"error": 0, "msg": "Success", "data": {
        "url_id": url_id
    }}), 200

@app.route(f"/{API_VERSION}/public/url_id", methods=["POST"])
def get_username():
    """Returns info about the url_id
    
    Method: GET
    
    Payload:
    {
        "url_id": "url_id"
    }
    """

    data = request.json

    if not all(key in data for key in ["url_id"]):
        return jsonify({"error": 1, "msg": "Invalid payload"}), 400
    
    url_id = data["url_id"]

    response = supabase.table("Links").select("*").eq("url_id", url_id).execute()
    db_link = response.data[0] if response.data else None

    if not db_link:
        return jsonify({"error": 1, "msg": "Url ID not found"}), 404
    
    uuid = db_link["uuid"]
    response = supabase.table("Users").select("*").eq("uuid", uuid).execute()
    db_user = response.data[0] if response.data else None

    if not db_user:
        return jsonify({"error": 1, "msg": "User not found"}), 404
    
    views = db_link["views"] + 1
    threading.Thread(target=Util.update_views, args=(url_id, views)).start()
    
    active_usernames = db_user["active_usernames"]
    active_username = active_usernames[db_link["platform"]]["username"]
    active_user_id = active_usernames[db_link["platform"]]["user_id"]
    if db_link["username"] != active_username:
        is_active = False
    else:
        is_active = True

    active_username_url = None
    open_profile_button_disabled = False

    if db_link["platform"] == "github":
        active_username_url = f"https://github.com/{active_username}"
    elif db_link["platform"] == "discord":
        active_username_url = f"https://discord.com/users/{active_user_id}"
    elif db_link["platform"] == "telegram":
        active_username_url = f"https://t.me/{active_username}"
    elif db_link["platform"] == "twitch":
        active_username_url = f"https://twitch.tv/{active_username}"
    elif db_link["platform"] == "instagram":
        active_username_url = f"https://instagram.com/{active_username}"
    elif db_link["platform"] == "twitter":
        active_username_url = f"https://twitter.com/{active_username}"

    return jsonify({"error": 0, "msg": "Success", "data": {
        "platform": db_link["platform"],
        "url_id_username": db_link["username"],
        "is_active": is_active,
        "db_user": db_user,
        "active_username": active_username,
        "active_username_url": active_username_url,
        "open_profile_button_disabled": open_profile_button_disabled
    }}), 200 

if __name__ == "__main__":
    app.run(debug=True)