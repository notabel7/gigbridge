import { useEffect, useRef, useState } from "react";

const CLIENT_ID = "536220764591-d3gpto8obvitv7gegoui8a8tk8mn1lks.apps.googleusercontent.com";
const LEVELS = ["Easy", "Medium", "Hard", "Very hard"];
const COLORS = ["#dc2626", "#d97706", "#65a30d", "#064e3b"];


function getStrength(password) {
  const types = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/];
  const score = types.filter((type) => type.test(password)).length;
  return password.length < 6 ? 0 : score - 1;
}

function GoogleButton() {
  const ref = useRef(null);

  useEffect(() => {
    function show() {
      if (!ref.current) return;
      window.google.accounts.id.initialize({
        client_id: CLIENT_ID,
        callback: () => alert("Google sign-in worked!"),
      });
      window.google.accounts.id.renderButton(ref.current, {
        theme: "outline", size: "large", text: "continue_with", width: 300,
      });
    }

    if (window.google) {
      show();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.onload = show;
    document.head.appendChild(script);
  }, []);

  return <div ref={ref} className="social" />;
}

function Login({ onCreate }) {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Demo: sign in submitted.");
  }
  return (
    <section className="login-card" style={{ height: "auto" }}>
      <h3>Welcome to GigBridge</h3>
      <p className="subtitle">Sign in or create your account</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" placeholder="you@example.com" required />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" placeholder="Enter your password" required />
        <a className="forgot" href="#">Forgot password?</a>
        <button type="submit" className="signin">Sign in</button>
      </form>
      <p className="or">OR</p>
      <button type="button" className="create" onClick={onCreate}>Create an account</button>
      <GoogleButton />
    </section>
  );
}

function Register({ onBack }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const level = getStrength(password);

  function handleSubmit(event) {
    event.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    alert("Demo: account form completed!");
    onBack();
  }

  return (
    <section className="login-card" style={{ height: "auto" }}>
      <h3>Create your account</h3>
      <p className="subtitle">Fill in your details below</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Full name</label>
        <input id="name" placeholder="Your full name" required />
        <label htmlFor="new-email">Email address</label>
        <input id="new-email" type="email" placeholder="you@example.com" required />
        <label htmlFor="new-password">Password</label>
        <input id="new-password" type="password" placeholder="6 to 12 characters"
          minLength={6} maxLength={12} required
          value={password} onChange={(e) => setPassword(e.target.value)} />
        {password && (
          <p className="subtitle" style={{ color: COLORS[level], marginBottom: 12 }}>
            Strength: {LEVELS[level]}
          </p>
        )}
        <label htmlFor="confirm">Confirm password</label>
        <input id="confirm" type="password" placeholder="Enter it again" maxLength={12} required
          value={confirm} onChange={(e) => { setConfirm(e.target.value); setError(""); }} />
        {error && <p className="subtitle" style={{ color: COLORS[0] }}>{error}</p>}
        <button type="submit" className="signin">Create account</button>
      </form>
      <p className="or">
        <button type="button" className="create" onClick={onBack}>Already have an account? Sign in</button>
      </p>
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState("login");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  return (
    <>
      <header>
        <h1 className="logo">Gig<span>Bridge</span></h1>
        <p className="tagline">ETHIOPIAN CREATIVE MARKETPLACE</p>
        <button type="button" className="menu-btn" aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <nav className="menu">
            <a href="#">Overview</a>
            <a href="#">Find Freelancers</a>
            <a href="#">My Requests</a>
            <a href="#">My Profile</a>
          </nav>
          <p className="menu-label">WORKSPACE</p>
          <nav className="menu workspace">
            <a href="#">Help &amp; support</a>
            <a href="#">Log out</a>
          </nav>
        </aside>

        <main className="content">
          <h2 className="page-title">
  <a href="#" onClick={(e) => { e.preventDefault(); setPage("login"); }}>Login</a>
  {" / "}
  <a href="#" onClick={(e) => { e.preventDefault(); setPage("register"); }}>Sign</a>
  {" / "}
  <a href="#" onClick={(e) =>{e.preventDefault(); setPage("register");}}>Up</a>
</h2>
          <p className="page-subtitle">
            {page === "login" ? "Welcome back — access your GigBridge account" : "Join GigBridge in a few steps"}
          </p>

          <div className="login-section">
            {page === "login"
              ? <Login onCreate={() => setPage("register")} />
              : <Register onBack={() => setPage("login")} />}
            <section className="promo">
              <h3>Your next great<br /><span>collaboration starts here.</span></h3>
              <p>A trusted space for clients and creative talent.</p>
            </section>
          </div>

          <footer>
            <p>GigBridge • Ethiopian Creative Marketplace</p>
            <p>© 2026 GigBridge</p>
          </footer>
        </main>
      </div>
    </>
  );
}
