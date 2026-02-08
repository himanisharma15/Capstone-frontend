import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="top-nav">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            +
          </div>
          <div>
            <p className="brand-title">CarePath</p>
            <p className="brand-subtitle">Appointments & Records</p>
          </div>
        </div>

        <nav aria-label="Primary">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/book">Book</NavLink>
          <NavLink to="/appointments">Appointments</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>

        <div className="nav-user">
          <div>
            <p className="nav-name">{user?.name}</p>
            <p className="nav-email">{user?.email}</p>
          </div>
          <button className="ghost" type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main id="main-content" className="content">
        <Outlet />
      </main>
    </div>
  );
}
