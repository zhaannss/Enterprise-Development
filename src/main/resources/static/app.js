"use strict";
(() => {
  const NIL_UUID = "00000000-0000-0000-0000-000000000000";
  let accessToken = null;      // the only place the token lives: not in the DOM, URL or localStorage
  let expiryTimer = null;

  const $ = (id) => document.getElementById(id);
  const cid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(16).slice(2));

  async function api(method, path, body) {
    const correlationId = cid();
    const headers = { Accept: "application/json", "X-Correlation-Id": correlationId };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (accessToken) headers.Authorization = "Bearer " + accessToken;
    try {
      const res = await fetch((window.API_BASE || "") + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
      const text = await res.text();
      let data = null;
      if (text) { try { data = JSON.parse(text); } catch { data = null; } }
      return { status: res.status, data, correlationId };
    } catch {
      return { status: 0, data: { code: "NETWORK", message: "server not reachable", correlationId }, correlationId };
    }
  }

  function addRow(dl, k, v) {
    const dt = document.createElement("dt"); dt.textContent = k;
    const dd = document.createElement("dd"); dd.textContent = v;
    dl.append(dt, dd);
  }

  // Shows status plus code/message/correlationId on errors, or the status token on success.
  function show(title, r, note) {
    const box = $("last");
    const ok = r.status >= 200 && r.status < 300;
    box.className = "last " + (ok ? "ok" : "bad");
    box.replaceChildren();
    const st = document.createElement("div");
    st.className = "st"; st.textContent = (r.status || "ERR") + " · " + title;
    box.append(st);
    const dl = document.createElement("dl");
    if (!ok) {
      const d = r.data || {};
      addRow(dl, "code", d.code || "—");
      addRow(dl, "message", d.message || "—");
      addRow(dl, "correlationId", d.correlationId || r.correlationId);
    } else if (r.data && r.data.status) {
      addRow(dl, "status", r.data.status);
    }
    if (note) addRow(dl, "note", note);
    box.append(dl);
    const li = document.createElement("li");
    li.textContent = new Date().toLocaleTimeString() + " — " + title + " → " + (r.status || "ERR");
    $("log").prepend(li);
  }

  function renderRecipe(d) {
    $("r-id").value = d.id;
    $("v-key").textContent = d.businessKey;
    $("v-title").textContent = d.title;
    const b = $("v-status");
    b.textContent = d.status;
    b.className = "badge " + d.status;
  }

  const recipeId = () => $("r-id").value.trim() || NIL_UUID;   // nil id still reaches the filter chain

  function renderSession(info) {
    const signedIn = !!info;
    $("login-form").hidden = signedIn;
    $("session").hidden = !signedIn;
    $("register-box").hidden = signedIn;
    $("who-chip").textContent = signedIn ? info.name + " · " + info.role : "Signed out";
    if (signedIn) {
      $("s-name").textContent = info.name;
      $("s-role").textContent = info.role;
      $("s-exp").textContent = info.minutes + " minutes (" + info.seconds + " s)";
    }
  }

  function signOut(message) {
    accessToken = null;
    clearTimeout(expiryTimer);
    renderSession(null);
    const m = $("login-msg"); m.className = "msg"; m.textContent = message || "";
  }

  $("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = $("username").value, password = $("password").value;
    $("password").value = "";
    await signIn(username, password);
  });

  // Used by the sign-in form and right after a successful registration.
  async function signIn(login, password) {
    const msg = $("login-msg");
    const r = await api("POST", "/api/v1/auth/login", { username: login, password });
    if (r.status !== 200) {
      accessToken = null;
      msg.className = "msg bad";
      const d = r.data || {};
      msg.textContent = r.status + " " + (d.code || "ERROR") + " — " + (d.message || "login failed");
      show("POST /api/v1/auth/login", r);
      return;
    }
    accessToken = r.data.accessToken;
    const seconds = r.data.expiresIn;
    const me = await api("GET", "/api/me");
    if (me.status !== 200) { signOut("could not read /api/me"); show("GET /api/me", me); return; }
    const role = me.data.authorities.map((a) => a.replace(/^ROLE_/, "")).join(", ");
    renderSession({ name: me.data.username, role, seconds, minutes: Math.round(seconds / 60) });
    msg.className = "msg ok"; msg.textContent = "Signed in. The token is kept in memory only.";
    clearTimeout(expiryTimer);
    expiryTimer = setTimeout(() => signOut("Token expired. Sign in again."), seconds * 1000);
    show("POST /api/v1/auth/login (token hidden)", { status: 200, data: null, correlationId: r.correlationId });
  }

  $("register-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = $("register-msg");
    const username = $("r-username").value, email = $("r-email").value, password = $("r-password").value;
    $("r-password").value = "";
    const r = await api("POST", "/api/v1/auth/register", { username, email, password });
    show("POST /api/v1/auth/register", r);
    if (r.status !== 201) {
      const d = r.data || {};
      msg.className = "msg bad";
      msg.textContent = r.status + " " + (d.code || "ERROR") + " — " + (d.message || "registration failed");
      return;
    }
    msg.className = "msg ok";
    msg.textContent = "Account " + r.data.username + " (" + r.data.email + ") created as " + r.data.role + ". Signing you in…";
    $("r-username").value = ""; $("r-email").value = "";
    $("register-box").open = false;
    await signIn(username, password);
  });

  $("logout").addEventListener("click", () => {
    signOut("Signed out. The token was dropped from memory.");
    show("Log out (no token in memory)", { status: 200, data: null, correlationId: "-" });
  });

  document.querySelectorAll("[data-fill]").forEach((btn) => btn.addEventListener("click", () => {
    const [u, p] = btn.dataset.fill.split("|");
    $("username").value = u; $("password").value = p;
  }));

  $("c-key").value = "RC-" + Math.floor(1000 + Math.random() * 9000);

  $("create-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const r = await api("POST", "/api/v1/recipes", { businessKey: $("c-key").value, title: $("c-title").value });
    show("POST /api/v1/recipes", r);
    if (r.status === 201) {
      renderRecipe(r.data);
      $("c-key").value = "RC-" + Math.floor(1000 + Math.random() * 9000);
    }
  });

  $("read").addEventListener("click", async () => {
    const r = await api("GET", "/api/v1/recipes/" + encodeURIComponent(recipeId()));
    show("GET /api/v1/recipes/{id}", r);
    if (r.status === 200) renderRecipe(r.data);
  });

  $("submit-mod").addEventListener("click", async () => {
    const r = await api("POST", "/api/v1/recipes/" + encodeURIComponent(recipeId()) + "/submit");
    show("POST …/submit", r);
    if (r.status === 200) renderRecipe(r.data);
  });

  $("approve").addEventListener("click", async () => {
    const r = await api("POST", "/api/v1/recipes/" + encodeURIComponent(recipeId()) + "/approve");
    if (r.status === 200) { show("POST …/approve", r); renderRecipe(r.data); return; }
    let note;
    if (r.status === 403) {
      const check = await api("GET", "/api/v1/recipes/" + encodeURIComponent(recipeId()));
      if (check.status === 200) {
        renderRecipe(check.data);
        note = "the row did not change: status is still " + check.data.status;
      }
    }
    show("POST …/approve", r, note);
  });
})();
