import os,re,secrets,hashlib,hmac,smtplib
from datetime import datetime,timedelta,date
from email.message import EmailMessage
from functools import wraps
import psycopg
from psycopg.rows import dict_row
from flask import Flask,render_template,request,jsonify,session,redirect,url_for,abort
from authlib.integrations.flask_client import OAuth
app=Flask(__name__);app.secret_key=os.getenv("SESSION_SECRET","")
app.config.update(SESSION_COOKIE_HTTPONLY=True,SESSION_COOKIE_SECURE=True,SESSION_COOKIE_SAMESITE="Lax",PERMANENT_SESSION_LIFETIME=timedelta(days=7))
oauth=OAuth(app)
if os.getenv("GOOGLE_CLIENT_ID") and os.getenv("GOOGLE_CLIENT_SECRET"):
 oauth.register(name="google",client_id=os.environ["GOOGLE_CLIENT_ID"],client_secret=os.environ["GOOGLE_CLIENT_SECRET"],server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",client_kwargs={"scope":"openid email profile"})
def db():
 if not os.getenv("DATABASE_URL"):raise RuntimeError("DATABASE_URL missing")
 return psycopg.connect(os.environ["DATABASE_URL"],row_factory=dict_row,connect_timeout=8)
def init_db():
 with db() as c:
  c.execute("CREATE TABLE IF NOT EXISTS users(id BIGSERIAL PRIMARY KEY,email TEXT UNIQUE NOT NULL,password_hash TEXT,verified BOOLEAN DEFAULT FALSE,google_sub TEXT UNIQUE)")
  c.execute("CREATE TABLE IF NOT EXISTS verify_tokens(token_hash TEXT PRIMARY KEY,user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,expires_at TIMESTAMPTZ NOT NULL)")
  c.execute("CREATE TABLE IF NOT EXISTS subjects(id BIGSERIAL PRIMARY KEY,user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,name TEXT NOT NULL,held INT DEFAULT 0,attended INT DEFAULT 0)")
  c.execute("CREATE TABLE IF NOT EXISTS class_logs(id BIGSERIAL PRIMARY KEY,user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,subject_id BIGINT REFERENCES subjects(id) ON DELETE CASCADE,class_date DATE NOT NULL,status TEXT CHECK(status IN ('present','absent')))")
  c.execute("CREATE INDEX IF NOT EXISTS logs_owner_date ON class_logs(user_id,class_date)")
def configured():return bool(app.secret_key and len(app.secret_key)>=32 and os.getenv("DATABASE_URL"))
def user():
 if not session.get("uid"):return None
 with db() as c:return c.execute("SELECT id,email FROM users WHERE id=%s AND verified",(session["uid"],)).fetchone()
def auth(f):
 @wraps(f)
 def w(*a,**k):
  if not user():return jsonify(error="Please sign in"),401
  return f(*a,**k)
 return w
def pw_hash(p,s=None):
 s=s or secrets.token_bytes(16);return s.hex()+":"+hashlib.pbkdf2_hmac("sha256",p.encode(),s,310000).hex()
def pw_ok(p,h):
 try:s,d=h.split(":");return hmac.compare_digest(pw_hash(p,bytes.fromhex(s)).split(":")[1],d)
 except:return False
@app.before_request
def setup():
 if request.endpoint!="static" and configured() and not getattr(app,"schema",False):init_db();app.schema=True
 if request.method in ("POST","PUT","PATCH","DELETE") and request.headers.get("Origin") and request.headers["Origin"].rstrip("/")!=request.host_url.rstrip("/"):abort(403)
@app.after_request
def headers(r):
 r.headers["X-Content-Type-Options"]="nosniff";r.headers["X-Frame-Options"]="DENY";r.headers["Referrer-Policy"]="strict-origin-when-cross-origin"
 r.headers["Content-Security-Policy"]="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
 if request.path.startswith("/api/"):r.headers["Cache-Control"]="no-store"
 return r
@app.get("/")
def home():return render_template("index.html",configured=configured())
@app.get("/health")
def health():return jsonify(status="ok",version="4.0.0",database_configured=bool(os.getenv("DATABASE_URL")))
@app.post("/signup")
def signup():
 if not configured():return jsonify(error="Secure server setup is pending."),503
 d=request.get_json() or {};email=str(d.get("email","")).strip().lower();p=str(d.get("password",""))
 if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+",email) or len(p)<10:return jsonify(error="Valid email and 10+ character password required."),400
 token=secrets.token_urlsafe(32)
 with db() as c:
  if c.execute("SELECT id FROM users WHERE email=%s",(email,)).fetchone():return jsonify(error="Account exists. Sign in instead."),409
  u=c.execute("INSERT INTO users(email,password_hash) VALUES(%s,%s) RETURNING id",(email,pw_hash(p))).fetchone()
  c.execute("INSERT INTO verify_tokens VALUES(%s,%s,%s)",(hashlib.sha256(token.encode()).hexdigest(),u["id"],datetime.utcnow()+timedelta(minutes=30)))
 try:
  m=EmailMessage();m["Subject"]="Verify BUNKED account";m["From"]=os.environ["MAIL_FROM"];m["To"]=email;m.set_content("Verify within 30 minutes: "+request.host_url+"verify?token="+token)
  with smtplib.SMTP(os.environ["SMTP_HOST"],int(os.getenv("SMTP_PORT","587")),timeout=10) as s:s.starttls();s.login(os.environ["SMTP_USER"],os.environ["SMTP_PASSWORD"]);s.send_message(m)
 except Exception:return jsonify(error="SMTP email service is not configured correctly."),503
 return jsonify(message="Check your email for the verification link.")
@app.get("/verify")
def verify():
 t=request.args.get("token","")
 with db() as c:
  x=c.execute("SELECT user_id FROM verify_tokens WHERE token_hash=%s AND expires_at>now()",(hashlib.sha256(t.encode()).hexdigest(),)).fetchone()
  if not x:return "Invalid or expired verification link",400
  c.execute("UPDATE users SET verified=TRUE WHERE id=%s",(x["user_id"],));c.execute("DELETE FROM verify_tokens WHERE user_id=%s",(x["user_id"],))
 session.clear();session["uid"]=x["user_id"];session.permanent=True;return redirect("/")
@app.post("/login")
def login():
 d=request.get_json() or {};e=str(d.get("email","")).lower()
 with db() as c:u=c.execute("SELECT id,password_hash,verified FROM users WHERE email=%s",(e,)).fetchone()
 if not u or not u["password_hash"] or not pw_ok(str(d.get("password","")),u["password_hash"]):return jsonify(error="Email or password incorrect"),401
 if not u["verified"]:return jsonify(error="Verify your email first"),403
 session.clear();session["uid"]=u["id"];session.permanent=True;return jsonify(ok=True)
@app.get("/auth/google")
def google_login():
 if "google" not in oauth._clients:return "Google OAuth is not configured",503
 return oauth.google.authorize_redirect(url_for("google_cb",_external=True,_scheme="https"))
@app.get("/auth/google/callback")
def google_cb():
 token=oauth.google.authorize_access_token();info=token.get("userinfo") or oauth.google.userinfo()
 if not info or not info.get("email_verified"):return "Verified Google email required",403
 with db() as c:
  u=c.execute("SELECT id FROM users WHERE google_sub=%s OR email=%s",(info["sub"],info["email"].lower())).fetchone()
  if u:c.execute("UPDATE users SET google_sub=%s,verified=TRUE WHERE id=%s",(info["sub"],u["id"]))
  else:u=c.execute("INSERT INTO users(email,google_sub,verified) VALUES(%s,%s,TRUE) RETURNING id",(info["email"].lower(),info["sub"])).fetchone()
 session.clear();session["uid"]=u["id"];session.permanent=True;return redirect("/")
@app.post("/logout")
def logout():session.clear();return jsonify(ok=True)
@app.get("/api/me")
@auth
def me():
 u=user()
 with db() as c:
  ss=c.execute("SELECT id,name,held,attended FROM subjects WHERE user_id=%s ORDER BY id",(u["id"],)).fetchall()
  ll=c.execute("SELECT id,subject_id,class_date,status FROM class_logs WHERE user_id=%s ORDER BY class_date DESC LIMIT 600",(u["id"],)).fetchall()
 return jsonify(user=u,subjects=ss,logs=[{**x,"class_date":x["class_date"].isoformat()} for x in ll])
@app.post("/api/subjects")
@auth
def add_subject():
 u=user();n=str((request.get_json() or {}).get("name","")).strip()[:60]
 if not n:return jsonify(error="Name required"),400
 with db() as c:x=c.execute("INSERT INTO subjects(user_id,name) VALUES(%s,%s) RETURNING id,name,held,attended",(u["id"],n)).fetchone()
 return jsonify(x),201
@app.post("/api/logs")
@auth
def add_log():
 u=user();d=request.get_json() or {};sid=d.get("subject_id");day=d.get("date");st=d.get("status")
 try:date.fromisoformat(day)
 except:return jsonify(error="Invalid date"),400
 if st not in ("present","absent"):return jsonify(error="Invalid status"),400
 with db() as c:
  if not c.execute("SELECT id FROM subjects WHERE id=%s AND user_id=%s",(sid,u["id"])).fetchone():return jsonify(error="Subject not found"),404
  c.execute("INSERT INTO class_logs(user_id,subject_id,class_date,status) VALUES(%s,%s,%s,%s)",(u["id"],sid,day,st))
  c.execute("UPDATE subjects SET held=held+1,attended=attended+%s WHERE id=%s AND user_id=%s",(int(st=="present"),sid,u["id"]))
 return jsonify(ok=True)
@app.delete("/api/subjects/<int:sid>")
@auth
def remove_subject(sid):
 u=user()
 with db() as c:c.execute("DELETE FROM subjects WHERE id=%s AND user_id=%s",(sid,u["id"]))
 return jsonify(ok=True)
@app.errorhandler(RuntimeError)
def config_error(e):return jsonify(error="Secure database setup is missing. Configure Vercel environment variables."),503
if __name__=="__main__":app.run(port=int(os.getenv("PORT",5000)),debug=False)
