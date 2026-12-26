// A tiny training app for practising sign-in. It runs only on your computer.
const http = require("node:http");
const crypto = require("node:crypto");

const PORT = 4318;
const { TRAINING_USER_PASSWORD, TRAINING_ADMIN_PASSWORD } = process.env;
if (!TRAINING_USER_PASSWORD || !TRAINING_ADMIN_PASSWORD) {
  console.error("Set TRAINING_USER_PASSWORD and TRAINING_ADMIN_PASSWORD (see .env.example)");
  process.exit(1);
}

const users = new Map(); // email -> { name, role, password, tasks }
const sessions = new Map(); // session id -> email
const addUser = (email, name, role, password) => users.set(email, { name, role, password, tasks: [] });
addUser("student@training.test", "Student", "user", TRAINING_USER_PASSWORD);
addUser("admin@training.test", "Admin", "admin", TRAINING_ADMIN_PASSWORD);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const page = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title} - Training App</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:520px;margin:40px auto;color:#1d2433}input,button{font:inherit;padding:6px 10px;margin:4px 0}
.error{color:#b3261e}header{border-bottom:2px solid #f26a0d;margin-bottom:16px}</style></head><body><header><h2>Training App</h2></header>${body}</body></html>`;

const loginForm = (errors = [], email = "") => page("Sign in", `<h1>Sign in</h1>
<form method="post" action="/login" novalidate>
<label for="email">Email</label><br><input id="email" name="email" value="${esc(email)}"><br>
<label for="password">Password</label><br><input id="password" name="password" type="password"><br>
<button>Sign in</button></form>${errors.map((e) => `<p class="error" role="alert">${e}</p>`).join("")}`);

function send(res, status, html, headers = {}) {
  res.writeHead(status, { "content-type": "text/html; charset=utf-8", ...headers });
  res.end(html);
}
const redirect = (res, to, headers = {}) => send(res, 303, "", { location: to, ...headers });
const readBody = (req) => new Promise((done) => {
  let data = "";
  req.on("data", (c) => (data += c));
  req.on("end", () => done(new URLSearchParams(data)));
});

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const sid = /(?:^|; )sid=([^;]+)/.exec(req.headers.cookie ?? "")?.[1];
  const email = sessions.get(sid);
  const user = users.get(email);
  const route = `${req.method} ${url.pathname}`;

  // test data: only for this training app, so that every test can have its own account
  if (route === "POST /api/test/users") {
    const fresh = `user-${crypto.randomUUID().slice(0, 8)}@training.test`;
    addUser(fresh, "Test User", "user", TRAINING_USER_PASSWORD);
    res.writeHead(201, { "content-type": "application/json" });
    return res.end(JSON.stringify({ email: fresh }));
  }
  if (route === "GET /login") return send(res, 200, loginForm());
  if (route === "POST /login") {
    const form = await readBody(req);
    const [name, password] = [form.get("email").trim(), form.get("password")];
    const errors = [!name && "Email is required", !password && "Password is required"].filter(Boolean);
    if (errors.length) return send(res, 400, loginForm(errors, name));
    if (users.get(name)?.password !== password) return send(res, 401, loginForm(["Invalid email or password"], name));
    const id = crypto.randomUUID();
    sessions.set(id, name);
    return redirect(res, "/account", { "set-cookie": `sid=${id}; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600` });
  }
  if (!user) return redirect(res, "/login");
  if (route === "GET /account") {
    const items = user.tasks.map((t) => `<li>${esc(t)}</li>`).join("");
    return send(res, 200, page("Account", `<h1>Welcome, ${user.name}</h1><p>Role: ${user.role}</p>
<form method="post" action="/tasks"><label for="task">New task</label> <input id="task" name="task"> <button>Add task</button></form>
<p data-test="count">${user.tasks.length} tasks</p><ul aria-label="Tasks">${items}</ul>`));
  }
  if (route === "POST /tasks") {
    const task = (await readBody(req)).get("task").trim();
    if (task) user.tasks.push(task);
    return redirect(res, "/account");
  }
  if (route === "GET /admin") {
    return user.role === "admin"
      ? send(res, 200, page("Admin", "<h1>Admin panel</h1>"))
      : send(res, 403, page("Denied", "<h1>Access denied</h1>"));
  }
  send(res, 404, page("Not found", "<h1>Not found</h1>"));
}).listen(PORT, "127.0.0.1");
