import { useState } from "react";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { recipeApi } from "../services/api";

export default function Defense() {
  const { user, login, logout } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [businessKey, setBusinessKey] = useState("");
  const [title, setTitle] = useState("");
  const [recipeId, setRecipeId] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const id = recipeId.trim();

  async function run(action, request) {
    setBusy(true);
    setResult(null);
    try {
      const response = await request();
      const { status, data } = response;
      setResult({ action, status, recipeStatus: data?.status });
      if (data?.id) setRecipeId(data.id);
    } catch (error) {
      const { status, data } = error.response || {};
      setResult({
        action,
        status,
        code: data?.code,
        message: data?.message || "The request could not be completed.",
        correlationId: data?.correlationId,
      });
    } finally {
      setBusy(false);
    }
  }

  async function signIn(event) {
    event.preventDefault();
    await run("Sign in", async () => {
      await login({ login: username.trim(), password });
      return { status: 200 };
    });
    setPassword("");
  }

  function create(event) {
    event.preventDefault();
    return run("Create recipe", () => recipeApi.create({
      businessKey: businessKey.trim(),
      title: title.trim(),
    }));
  }

  function signOut() {
    logout();
    if (id) return run("Read after logout", () => recipeApi.get(id));
    setResult(null);
  }

  return (
    <Layout>
      <div className="page-container defense-page">
        <section className="page-intro compact">
          <h1>Hearth &amp; Thyme defense walkthrough</h1>
          <p>Roles: JUNIOR and SENIOR. Local development usernames: junior and senior (dev-only).</p>
        </section>

        <section className="panel">
          {user ? (
            <>
              <p>{user.username} · {user.role} · {user.expiresIn / 60} minute token</p>
              <button className="button outline" disabled={busy} onClick={signOut}>
                {id ? "Log out and read recipe" : "Log out"}
              </button>
            </>
          ) : (
            <form onSubmit={signIn}>
              <label className="field">Username or email
                <input required autoComplete="username" value={username}
                  onChange={(event) => setUsername(event.target.value)} />
              </label>
              <label className="field">Password
                <input required type="password" autoComplete="current-password" value={password}
                  onChange={(event) => setPassword(event.target.value)} />
              </label>
              <button className="button primary" disabled={busy}>Sign in</button>
            </form>
          )}
        </section>

        {user && (
          <section className="panel">
            <h2>Create a recipe</h2>
            <form onSubmit={create}>
              <label className="field">Business key
                <input required value={businessKey} onChange={(event) => setBusinessKey(event.target.value)} />
              </label>
              <label className="field">Title
                <input required value={title} onChange={(event) => setTitle(event.target.value)} />
              </label>
              <button className="button primary" disabled={busy}>Create recipe</button>
            </form>
          </section>
        )}

        <section className="panel">
          <h2>Recipe status</h2>
          <label className="field">Recipe UUID
            <input value={recipeId} onChange={(event) => setRecipeId(event.target.value)} />
          </label>
          <button className="button outline" disabled={busy || !id}
            onClick={() => run("Read recipe", () => recipeApi.get(id))}>Read</button>
          <button className="button outline" disabled={busy || !id || !user}
            onClick={() => run("Submit recipe", () => recipeApi.submit(id))}>Submit</button>
          <button className="button primary" disabled={busy || !id || !user}
            onClick={() => run("Approve recipe", () => recipeApi.approve(id))}>Approve</button>
        </section>

        <section aria-live="polite" className="panel">
          {busy && <p>Waiting for the API…</p>}
          {result && (
            <>
              <p><strong>{result.action}</strong>{result.status && ` · HTTP ${result.status}`}</p>
              {result.recipeStatus && <p>Recipe status: {result.recipeStatus}</p>}
              {result.code && <p>{result.code}</p>}
              {result.message && <p>{result.message}</p>}
              {result.correlationId && <p>Correlation ID: <code>{result.correlationId}</code></p>}
            </>
          )}
        </section>
      </div>
    </Layout>
  );
}
