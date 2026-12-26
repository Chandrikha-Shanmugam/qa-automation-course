"""A tiny practice API for your own computer. Made-up values only.  python3 training/server.py"""
import json, secrets
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

USER, PASSWORD, API_KEY = "trainee", "practice-only", "practice-key"
TOKENS, BUGS = set(), {}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send(self, status, body):
        data = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def body(self):
        try:
            return json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
        except ValueError:
            return None

    def signed_in(self):
        return self.headers.get("Authorization", "").removeprefix("Bearer ") in TOKENS

    def do_GET(self):
        if self.path == "/health":                       # No Auth
            return self.send(200, {"status": "ok"})
        if self.path == "/stock":                        # API Key
            if self.headers.get("X-API-Key") != API_KEY:
                return self.send(401, {"error": "API key required"})
            return self.send(200, {"item": "pliers", "count": 7})
        if self.path == "/me":                           # Bearer Token
            if not self.signed_in():
                return self.send(401, {"error": "Unauthorized"})
            return self.send(200, {"user": USER})
        if self.path == "/bugs":
            return self.send(200, {"total": len(BUGS), "data": list(BUGS.values())})
        self.send(404, {"error": "Not found"})

    def do_POST(self):
        data = self.body()
        if data is None:
            return self.send(400, {"error": "Body must be valid JSON"})
        if self.path == "/login":
            if not data.get("user") or not data.get("password"):
                return self.send(400, {"error": "user and password are required"})
            if (data["user"], data["password"]) != (USER, PASSWORD):
                return self.send(401, {"error": "Unauthorized"})
            token = secrets.token_hex(16)
            TOKENS.add(token)
            return self.send(200, {"access_token": token, "token_type": "bearer"})
        if self.path == "/bugs":                         # every POST creates a new one
            number = len(BUGS) + 1
            BUGS[number] = {"id": number, "title": data.get("title")}
            return self.send(201, BUGS[number])
        self.send(404, {"error": "Not found"})

    def do_PUT(self):
        data = self.body()
        number = int(self.path.rsplit("/", 1)[-1])
        if number not in BUGS or data is None:
            return self.send(404, {"error": "Not found"})
        BUGS[number] = {"id": number, "title": data.get("title")}   # same request, same result
        self.send(200, BUGS[number])


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 8321), Handler).serve_forever()
