"""Vercel Python function: POST /api/contact emails an enquiry to the agency.

Needs environment variables SMTP_USER and SMTP_PASS (a Gmail App Password).
Optional: CONTACT_TO (defaults to the agency email). No extra packages needed.
"""
import json
import os
import re
import smtplib
import ssl
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler
from urllib.parse import urlsplit

AGENCY_EMAIL = "team.contentmanager@gmail.com"
LIMITS = {"name": 80, "phone": 16, "email": 120, "service": 80, "message": 1500}
MAX_BODY = 10_000


def clean(data):
    """Return (fields, error)."""
    fields = {}
    for key, limit in LIMITS.items():
        value = str(data.get(key, "")).strip()[:limit]
        if key != "message":
            value = " ".join(value.split())  # no line breaks in header values
        fields[key] = value
    if not fields["name"]:
        return None, "Please enter your name."
    if not re.fullmatch(r"[0-9+\- ]{10,16}", fields["phone"]):
        return None, "Please enter a valid phone number."
    if fields["email"] and not re.fullmatch(r"[^@\s,<>]+@[^@\s,<>]+\.[^@\s,<>]+", fields["email"]):
        return None, "Please enter a valid email address."
    return fields, None


def send_email(fields, user, password):
    msg = EmailMessage()
    msg["Subject"] = f"Website enquiry from {fields['name']}"
    msg["From"] = user
    msg["To"] = os.environ.get("CONTACT_TO", AGENCY_EMAIL)
    if fields["email"]:
        msg["Reply-To"] = fields["email"]
    msg.set_content("\n".join(f"{k.title()}: {v or '-'}" for k, v in fields.items()))
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, context=ssl.create_default_context(), timeout=8) as smtp:
        smtp.login(user, password)
        smtp.send_message(msg)


class handler(BaseHTTPRequestHandler):
    def reply(self, status, body):
        raw = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        self.reply(200, {"ok": True, "service": "contact"})

    def do_POST(self):
        if self.headers.get_content_type() != "application/json":
            return self.reply(415, {"ok": False, "error": "Invalid request."})
        origin = self.headers.get("Origin")
        if origin and urlsplit(origin).netloc != self.headers.get("Host"):
            return self.reply(403, {"ok": False, "error": "Request not allowed."})
        try:
            length = int(self.headers.get("Content-Length", 0))
            if not 0 < length <= MAX_BODY:
                raise ValueError
            data = json.loads(self.rfile.read(length))
            if not isinstance(data, dict):
                raise ValueError
        except (ValueError, RecursionError):
            return self.reply(400, {"ok": False, "error": "Invalid request."})

        if data.get("website"):  # honeypot: only bots fill this
            return self.reply(200, {"ok": True})

        fields, error = clean(data)
        if error:
            return self.reply(400, {"ok": False, "error": error})

        user, password = os.environ.get("SMTP_USER"), os.environ.get("SMTP_PASS")
        if not user or not password:
            return self.reply(503, {"ok": False, "error": "Email is not set up yet. Please send your enquiry on WhatsApp."})
        try:
            send_email(fields, user, password)
        except (smtplib.SMTPException, OSError) as exc:
            print(f"Email failed: {type(exc).__name__}")
            return self.reply(502, {"ok": False, "error": "The email could not be sent. Please send your enquiry on WhatsApp."})
        self.reply(200, {"ok": True})
