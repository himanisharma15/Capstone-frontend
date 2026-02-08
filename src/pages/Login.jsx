import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!name.trim() || !email.trim()) {
      addToast('Please enter both name and email', 'error');
      return;
    }
    
    if (!email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }
    
    login({ email, name });
    addToast(`Welcome back, ${name}!`, 'success');
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-layout">
      <div className="auth-visual-side">
        <div className="auth-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 5L20 20L33 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="3"/>
              <circle cx="20" cy="20" r="2" fill="currentColor"/>
            </svg>
          </div>
          <h2>CarePath</h2>
          <p>Healthcare made accessible</p>
        </div>
        <div className="auth-features">
          <div className="feature-item">
            <div className="feature-icon">🩺</div>
            <h3>Expert Care</h3>
            <p>Connect with top specialists</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📅</div>
            <h3>Easy Booking</h3>
            <p>Schedule appointments instantly</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📊</div>
            <h3>Track Health</h3>
            <p>Monitor vitals & records</p>
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <div className="auth-header">
            <p className="eyebrow">Welcome back</p>
            <h1>Sign in to your account</h1>
            <p className="subtle">
              Access your appointments, records, and lab insights in one secure place.
            </p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Full name
              </label>
              <input
                id="name"
                type="text"
                className="form-input"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                aria-label="Full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
              />
            </div>

            <button type="submit" className="auth-submit-btn">
              Continue to Dashboard
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 3L14 10L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>

          <div className="auth-divider">
            <span>Demo Mode</span>
          </div>

          <p className="auth-footer">
            🔒 This is a demo application. Any email works and your session is saved locally.
          </p>
        </div>
      </div>
    </div>
  );
}
