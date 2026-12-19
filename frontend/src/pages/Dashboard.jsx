import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
const blank = { title: "", description: "", dueDate: "" };
export default function Dashboard() {
  const { request, logout, user } = useContext(AuthContext),
    nav = useNavigate();
  const [tasks, T] = useState([]),
    [form, F] = useState(blank),
    [editing, Q] = useState(null),
    [loading, L] = useState(true),
    [busy, B] = useState(false),
    [notice, N] = useState("");
  async function load() {
    try {
      T(await request("/tasks"));
    } catch (e) {
      N(e.message);
      if (/token|access denied|expired/i.test(e.message)) {
        logout();
        nav("/login");
      }
    } finally {
      L(false);
    }
  } // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
  useEffect(() => {
    load();
  }, []);
  const change = (e) => F({ ...form, [e.target.name]: e.target.value });
  async function save(e) {
    e.preventDefault();
    B(true);
    N("");
    const body = { ...form, dueDate: form.dueDate || null };
    try {
      if (editing) {
        const updated = await request(`/tasks/${editing}`, {
          method: "PATCH",
          body: JSON.stringify(body),
        });
        T((a) => a.map((t) => (t.id === editing ? updated : t)));
      } else {
        const created = await request("/tasks", {
          method: "POST",
          body: JSON.stringify(body),
        });
        T((a) => [created, ...a]);
      }
      F(blank);
      Q(null);
    } catch (e) {
      N(e.message);
    } finally {
      B(false);
    }
  }
  function edit(t) {
    Q(t.id);
    F({
      title: t.title,
      description: t.description || "",
      dueDate: t.dueDate ? t.dueDate.slice(0, 10) : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function toggle(t) {
    try {
      const updated = await request(`/tasks/${t.id}`, {
        method: "PATCH",
        body: JSON.stringify({ isCompleted: !t.isCompleted }),
      });
      T((a) => a.map((x) => (x.id === t.id ? updated : x)));
    } catch (e) {
      N(e.message);
    }
  }
  async function remove(t) {
    try {
      await request(`/tasks/${t.id}`, { method: "DELETE" });
      T((a) => a.filter((x) => x.id !== t.id));
    } catch (e) {
      N(e.message);
    }
  }
  function signout() {
    logout();
    nav("/login");
  }
  return (
    <main className="dashboard">
      <header className="top">
        <div>
          <span className="eyebrow">TASKFLOW · PERSONAL SPACE</span>
          <h1>Good to see you{user?.name ? `, ${user.name}` : ""}.</h1>
          <p>A clear list makes room for clear thinking.</p>
        </div>
        <button className="secondary" onClick={signout}>
          Sign out
        </button>
      </header>
      {notice && (
        <div className="notice" role="alert">
          {notice}
          <button
            className="dismiss"
            onClick={() => N("")}
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      )}
      <form className="composer" onSubmit={save}>
        <div className="section-title">
          <div>
            <span className="eyebrow">
              {editing ? "UPDATE TASK" : "CAPTURE A THOUGHT"}
            </span>
            <h2>{editing ? "Edit task" : "What needs doing?"}</h2>
          </div>
        </div>
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={change}
            maxLength="100"
            required
            placeholder="e.g. Finish project proposal"
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            rows="3"
            placeholder="Add a few helpful details"
          />
        </label>
        <div className="form-bottom">
          <label>
            Due date
            <input
              name="dueDate"
              type="date"
              value={form.dueDate}
              onChange={change}
            />
          </label>
          <div>
            {editing && (
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  F(blank);
                  Q(null);
                }}
              >
                Cancel
              </button>
            )}{" "}
            <button disabled={busy}>
              {busy ? "Saving…" : editing ? "Save changes" : "Add task"}
            </button>
          </div>
        </div>
      </form>
      <section className="task-section">
        <div className="section-title">
          <div>
            <span className="eyebrow">YOUR TASKS</span>
            <h2>
              Today and beyond <span className="count">{tasks.length}</span>
            </h2>
          </div>
        </div>
        {loading ? (
          <div className="grid" aria-label="Loading tasks">
            {[1, 2, 3].map((_, i) => (
              <div className="skeleton" key={i} />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty">
            <span>✳</span>
            <h3>Nothing on your list yet</h3>
            <p>Add your first task above and it will be waiting here.</p>
          </div>
        ) : (
          <div className="grid">
            {tasks.map((t) => (
              <article
                className={`task ${t.isCompleted ? "done" : ""}`}
                key={t.id}
              >
                <div className="task-head">
                  <button
                    className="check"
                    aria-label={
                      t.isCompleted ? "Mark incomplete" : "Mark complete"
                    }
                    onClick={() => toggle(t)}
                  >
                    {t.isCompleted ? "✓" : ""}
                  </button>
                  <span className="status">
                    {t.isCompleted ? "COMPLETED" : "IN PROGRESS"}
                  </span>
                  <button
                    className="delete"
                    aria-label={`Delete ${t.title}`}
                    onClick={() => remove(t)}
                  >
                    ×
                  </button>
                </div>
                <h3>{t.title}</h3>
                {t.description && <p>{t.description}</p>}
                {t.dueDate && (
                  <div className="due">
                    ◷ &nbsp;Due{" "}
                    {new Date(t.dueDate).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </div>
                )}
                <button className="edit" onClick={() => edit(t)}>
                  Edit task ↗
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
