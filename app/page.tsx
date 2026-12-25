"use client";
import { useState, useEffect, useRef, FormEvent, ReactNode } from "react";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Activity,
  LayoutGrid,
  CheckCircle2,
  ArrowUpRight,
  Download,
  Plus,
  ArrowLeft,
  Moon,
  Sun,
  PlayCircle,
  Hospital,
} from "lucide-react";
import { modules, samples, Row } from "./data";
type Account = { uid: string; name: string };
function Brand() {
  return (
    <a className="brand" href="/">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
        <path
          fill="currentColor"
          d="M13 5Q13 2 16 2H24Q27 2 27 5V13H35Q38 13 38 16V24Q38 27 35 27H27V35Q27 38 24 38H16Q13 38 13 35V27H5Q2 27 2 24V16Q2 13 5 13H13Z"
        />
        <path
          d="M3 21H12L16 15L20 26L24 17L27 21H37"
          stroke="white"
          fill="none"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
      MedOps<span>360</span>
    </a>
  );
}
function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close} aria-label={title}>
      <div className="line">
        <h2>{title}</h2>
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
const configured = !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
export default function Home() {
  const [menu, setMenu] = useState(false),
    [drop, setDrop] = useState(false),
    [all, setAll] = useState(false),
    [modal, show] = useState(""),
    [msg, message] = useState(""),
    [account, set] = useState<Account | null>(null),
    [initial, start] = useState(-1);
  useEffect(() => {
    function route() {
      const url = new URL(location.href);
      if (url.searchParams.has("demo")) {
        const index = Number(url.searchParams.get("module") ?? -1);
        start(modules[index] ? index : -1);
        set({ uid: "", name: "Demo Hospital" });
      } else set(null);
    }
    route();
    window.addEventListener("popstate", route);
    return () => window.removeEventListener("popstate", route);
  }, []);
  function open(s: string) {
    setMenu(false);
    setDrop(false);
    message("");
    show(s);
  }
  function demo(m = -1) {
    history.pushState(null, "", "/?demo=1&module=" + m);
    start(m);
    set({ uid: "", name: "Demo Hospital" });
    open("");
    window.scrollTo(0, 0);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget),
      v = (s: string) => String(data.get(s) || "");
    if (modal === "Request a demo") {
      const url =
        "mailto:" +
        process.env.NEXT_PUBLIC_CONTACT_EMAIL +
        "?subject=MedOps360%20demo&body=" +
        encodeURIComponent(
          "Please arrange a demo for " +
            v("hospital") +
            ". Contact: " +
            v("email"),
        );
      location.href = url;
      message("Send the request from your email app.");
      return;
    }
    try {
      message("Please wait…");
      const result = await (
        await import("./cloud")
      ).login(modal, v("email"), v("password"), v("hospital"));
      if (typeof result === "string") message(result);
      else {
        start(-1);
        set(result);
        open("");
      }
    } catch (err) {
      message((err as Error).message);
    }
  }
  if (account)
    return (
      <Workspace
        account={account}
        initial={initial}
        exit={async () => {
          if (account.uid) await (await import("./cloud")).logout();
          history.replaceState(null, "", "/");
          set(null);
          window.scrollTo(0, 0);
        }}
      />
    );
  const request = modal === "Request a demo",
    available = request ? !!process.env.NEXT_PUBLIC_CONTACT_EMAIL : configured;
  return (
    <>
      <header>
        <div className="wrap line">
          <Brand />
          <button
            aria-label="Menu"
            className="hamb"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav className={menu ? "shown" : ""}>
            <div className="drop">
              <button aria-expanded={drop} onClick={() => setDrop(!drop)}>
                Solutions <ChevronDown size={16} />
              </button>
              {drop && (
                <div className="panel">
                  {[
                    "Patient flow",
                    "Resource management",
                    "Financial operations",
                  ].map((s, i) => (
                    <button key={s} onClick={() => open(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a href="#modules" onClick={() => open("")}>
              Modules
            </a>
            <button onClick={() => open("Pricing")}>Pricing</button>
            <button onClick={() => open("About us")}>About us</button>
            <button className="login" onClick={() => open("Log in")}>
              Log in
            </button>
            <button className="primary" onClick={() => open("Request a demo")}>
              Request a demo <ArrowRight size={17} />
            </button>
          </nav>
        </div>
      </header>
      <main
        onClick={() => {
          setDrop(false);
          setMenu(false);
        }}
      >
        <section className="hero">
          <div className="photo" />
          <div className="wrap">
            <div className="eyebrow">
              <Activity size={17} /> Hospital management software
            </div>
            <h1>
              Hospital operations,
              <br />
              <span>simplified.</span>
            </h1>
            <p>
              Manage appointments, beds, pharmacy, billing, and more in one
              connected workspace built for modern hospitals.
            </p>
            <div className="actions">
              <button className="primary" onClick={() => demo()}>
                Explore live demo <ArrowRight size={19} />
              </button>
              <button
                className="secondary"
                onClick={() => open("Register hospital")}
              >
                <Hospital size={19} /> Register hospital
              </button>
            </div>
            <div className="note">
              <CheckCircle2 /> No credit card required <CheckCircle2 /> Instant
              demo access
            </div>
          </div>
        </section>
        <section className="wrap modules" id="modules">
          <div className="line">
            <div>
              <small>Platform modules</small>
              <h2>Everything in one place</h2>
            </div>
            <button className="link" onClick={() => setAll(!all)}>
              {all ? "Show fewer" : "View all modules"} <ArrowRight size={17} />
            </button>
          </div>
          <div className="grid">
            {modules.slice(0, all ? 10 : 4).map(([name, Icon, desc], i) => (
              <button className="card" key={name} onClick={() => demo(i)}>
                <div className="line">
                  <i>
                    <Icon />
                  </i>
                  <ArrowUpRight size={19} />
                </div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap line">
        <Brand />
        <button onClick={() => open("Request a demo")}>
          Contact us <ArrowUpRight size={17} />
        </button>
      </footer>
      {modal && (
        <Modal title={modal} close={() => open("")}>
          {[
            "Pricing",
            "About us",
            "Patient flow",
            "Resource management",
            "Financial operations",
          ].includes(modal) ? (
            <>
              <p>
                {
                  (
                    {
                      Pricing:
                        "The interactive demo is free. Hospital pricing is quoted individually based on the number of facilities and modules needed.",
                      "About us":
                        "MedOps360 brings reception, ward, laboratory and administrative teams into one workspace for hospitals and clinics across Andhra Pradesh and Telangana.",
                      "Patient flow":
                        "Schedule visits, monitor the OPD queue and track laboratory requests from collection through review.",
                      "Resource management":
                        "Check bed availability, inventory levels, equipment service dates and staff shifts.",
                      "Financial operations":
                        "Follow outstanding invoices, payments, expenses and insurance claims.",
                    } as Record<string, string>
                  )[modal]
                }
              </p>
              <button
                className="primary"
                onClick={() =>
                  modal === "Pricing"
                    ? open("Request a demo")
                    : demo(
                        modal === "Patient flow"
                          ? 0
                          : modal === "Resource management"
                            ? 1
                            : modal === "Financial operations"
                              ? 3
                              : -1,
                      )
                }
              >
                {modal === "Pricing" ? "Contact us" : "Explore live demo"}{" "}
                <ArrowRight />
              </button>
            </>
          ) : (
            <>
              {available ? (
                <form onSubmit={submit}>
                  {(request || modal === "Register hospital") && (
                    <label>
                      Hospital name
                      <input name="hospital" required />
                    </label>
                  )}
                  <label>
                    Work email
                    <input type="email" required name="email" />
                  </label>
                  {!request && modal !== "Reset password" && (
                    <label>
                      Password
                      <input
                        type="password"
                        required
                        minLength={8}
                        name="password"
                      />
                    </label>
                  )}
                  <button disabled={msg === "Please wait…"} className="primary">
                    {request ? "Open email draft" : modal}
                  </button>
                  <p role="status">{msg}</p>
                </form>
              ) : (
                <p>
                  {request
                    ? "Start a self-guided tour of all ten modules with sample records. Guided demo scheduling is unavailable in this preview."
                    : "Cloud accounts require Firebase configuration. You can explore the full demo without signing in."}
                </p>
              )}
              {modal === "Log in" && configured && (
                <button className="link" onClick={() => open("Reset password")}>
                  Forgot password?
                </button>
              )}
              <button
                className={available ? "link" : "primary"}
                onClick={() => demo()}
              >
                <PlayCircle /> Explore live demo
              </button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
function Workspace({
  account: { uid, name },
  initial,
  exit,
}: {
  account: Account;
  initial: number;
  exit: () => void;
}) {
  const [m, select] = useState(initial),
    [rows, setRows] = useState<Row[]>([]),
    [edit, setEdit] = useState<Row | null>(null),
    [q, search] = useState(""),
    [status, filter] = useState(""),
    [dark, toggle] = useState(false),
    [error, report] = useState(""),
    [busy, wait] = useState(false);
  const key = "medops-demo-v1";
  useEffect(() => {
    if (!uid) {
      setRows(JSON.parse(localStorage.getItem(key) || "null") || samples());
      return;
    }
    let stop: (() => void) | undefined,
      active = true;
    import("./cloud").then((c) => {
      if (active)
        stop = c.watch(uid, setRows, () =>
          report("Cannot load records. Check permissions."),
        );
    });
    return () => {
      active = false;
      stop?.();
    };
  }, [uid]);
  function go(i: number) {
    if (!uid) history.replaceState(null, "", "/?demo=1&module=" + i);
    select(i);
    filter("");
    search("");
    window.scrollTo(0, 0);
  }
  async function change(r: Row, remove = false) {
    wait(true);
    report("");
    try {
      if (uid) await (await import("./cloud")).save(uid, r, remove);
      else {
        const next = rows.filter((x) => x.id !== r.id);
        if (!remove) next.unshift(r);
        localStorage.setItem(key, JSON.stringify(next));
        setRows(next);
      }
      setEdit(null);
    } catch {
      report("Unable to save. Check access and storage.");
    } finally {
      wait(false);
    }
  }
  const mod = modules[Math.max(0, m)],
    states = mod[5].split("|");
  const list = rows
    .filter(
      (r) =>
        (m < 0 || r.m === m) &&
        (!status || r.state === status) &&
        [r.name, r.detail, r.state, r.date, modules[r.m][0]]
          .join(" ")
          .toLowerCase()
          .includes(q.toLowerCase()),
    )
    .sort((a, b) => b.updated - a.updated);
  const cols =
    m < 0
      ? ["Module", "Record", "Details", "Status", "Updated"]
      : [mod[3], mod[4], "Status", ...(mod.slice(6) as string[])];
  const cells = (r: Row) =>
    m < 0
      ? [
          modules[r.m][0],
          r.name,
          r.detail,
          r.state,
          new Date(r.updated).toLocaleString("en-IN"),
        ]
      : [
          r.name,
          r.detail,
          r.state,
          ...(mod[6] ? [r.date.replace("T", " ")] : []),
          ...(mod[7] ? [String(r.amount)] : []),
        ];
  function download() {
    const csv = [cols, ...list.map(cells)]
      .map((row) =>
        row
          .map(
            (v) =>
              '"' + v.replace(/^([\s=+@-])/, "'$1").replaceAll('"', '""') + '"',
          )
          .join(","),
      )
      .join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv" }),
    );
    a.download = "MedOps360.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  const form = edit && modules[edit.m];
  return (
    <div className={"workspace " + (dark ? "dark" : "")}>
      <header className="line">
        <Brand />
        <div className="actions">
          <button aria-label="Toggle theme" onClick={() => toggle(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button onClick={exit}>
            <ArrowLeft size={17} />
            {uid ? "Log out" : "Exit demo"}
          </button>
        </div>
      </header>
      <div className="shell">
        <aside>
          <button className={m === -1 ? "active" : ""} onClick={() => go(-1)}>
            <LayoutGrid />
            Overview
          </button>
          {modules.map(([s, I], i) => (
            <button
              key={s}
              className={m === i ? "active" : ""}
              onClick={() => go(i)}
            >
              <I />
              {s}
            </button>
          ))}
        </aside>
        <article>
          <small>{name}</small>
          <div className="line">
            <h2>{m < 0 ? "Operations overview" : mod[0]}</h2>
            {m >= 0 && (
              <button
                className="primary"
                onClick={() =>
                  setEdit({
                    id: crypto.randomUUID(),
                    m,
                    name: "",
                    state: states[0],
                    detail: "",
                    date: "",
                    amount: 0,
                    updated: 0,
                  })
                }
              >
                <Plus size={18} />
                Add record
              </button>
            )}
          </div>
          <p>
            {uid
              ? "Test workspace"
              : "Synthetic data • Changes saved in this browser"}{" "}
            · Do not enter patient information
          </p>
          {m < 0 ? (
            <div className="grid">
              {["Scheduled", "Available", "Low stock", "Outstanding"].map(
                (s, i) => {
                  const I = modules[i][1],
                    items = rows.filter((r) => r.m === i && r.state === s);
                  return (
                    <button
                      key={s}
                      className="card"
                      onClick={() => {
                        go(i);
                        filter(s);
                      }}
                    >
                      <i>
                        <I />
                      </i>
                      <h3>
                        {i === 3
                          ? "₹" +
                            items
                              .reduce((a, b) => a + b.amount, 0)
                              .toLocaleString("en-IN")
                          : items.length}
                      </h3>
                      {
                        [
                          "Scheduled visits",
                          "Available beds",
                          "Low stock",
                          "Outstanding",
                        ][i]
                      }
                    </button>
                  );
                },
              )}
            </div>
          ) : (
            <div className="actions">
              {states.map((s) => (
                <button
                  key={s}
                  className={status === s ? "active" : "secondary"}
                  onClick={() => filter(status === s ? "" : s)}
                >
                  {s} · {rows.filter((r) => r.m === m && r.state === s).length}
                </button>
              ))}
            </div>
          )}
          <div className="tools line">
            <input
              placeholder="Search records…"
              aria-label="Search records"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
            <button className="link" onClick={download}>
              <Download size={17} />
              Export CSV
            </button>
          </div>
          {!edit && error && <p role="alert">{error}</p>}
          <div className="table">
            <table>
              <thead>
                <tr>
                  {cols.map((s) => (
                    <th key={s}>{s}</th>
                  ))}
                  <th>Edit</th>
                </tr>
              </thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.id} onClick={() => setEdit(r)}>
                    {cells(r).map((v, i) => (
                      <td key={i}>{cols[i] === "Status" ? <b>{v}</b> : v}</td>
                    ))}
                    <td>
                      <button className="link" aria-label={"Edit " + r.name}>
                        <ArrowUpRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!list.length && <p>No matching records</p>}
          </div>
        </article>
      </div>
      {edit && form && (
        <Modal title={form[0]} close={() => setEdit(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              change({ ...edit, updated: Date.now() });
            }}
          >
            <label>
              {form[3]}
              <input
                required
                pattern=".*\S.*"
                value={edit.name}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
            </label>
            <label>
              {form[4]}
              <input
                required
                value={edit.detail}
                onChange={(e) => setEdit({ ...edit, detail: e.target.value })}
              />
            </label>
            <label>
              Status
              <select
                value={edit.state}
                onChange={(e) => setEdit({ ...edit, state: e.target.value })}
              >
                {form[5].split("|").map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            {form[6] && (
              <label>
                {form[6]}
                <input
                  required
                  type={[0, 7].includes(edit.m) ? "datetime-local" : "date"}
                  value={edit.date}
                  onChange={(e) => setEdit({ ...edit, date: e.target.value })}
                />
              </label>
            )}
            {form[7] && (
              <label>
                {form[7]}
                <input
                  type="number"
                  step={edit.m === 2 ? 1 : 0.01}
                  min={0}
                  required
                  value={edit.amount}
                  onChange={(e) =>
                    setEdit({ ...edit, amount: +e.target.value })
                  }
                />
              </label>
            )}
            {error && <p role="alert">{error}</p>}
            <div className="line">
              <button disabled={busy} className="primary">
                Save record
              </button>
              {!!edit.updated && (
                <button
                  disabled={busy}
                  type="button"
                  onClick={() =>
                    confirm("Delete this record?") && change(edit, true)
                  }
                >
                  Delete
                </button>
              )}
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
