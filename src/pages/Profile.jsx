import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchLabResults, fetchRecords } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Profile() {
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const [phone, setPhone] = useState("+91 90000 12345");
  const [address, setAddress] = useState("402, Parkview Residency");
  const { data: records = [] } = useQuery({
    queryKey: ["records"],
    queryFn: fetchRecords,
  });
  const { data: labs = [] } = useQuery({
    queryKey: ["labs"],
    queryFn: fetchLabResults,
  });
  
  const handleSaveUpdates = () => {
    // Validate phone and address
    if (!phone.trim()) {
      addToast('Phone number is required', 'error');
      return;
    }
    if (!address.trim()) {
      addToast('Address is required', 'error');
      return;
    }
    
    // Simulate save (in real app, would call API)
    addToast('Profile updated successfully!', 'success');
  };
  
  const handleLogout = () => {
    logout();
    addToast('Logged out successfully', 'info');
  };

  return (
    <div className="page profile">
      <header className="page-header">
        <div>
          <h1>Profile & settings</h1>
          <p className="subtle">Manage your details and see care history.</p>
        </div>
        <button className="ghost" type="button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="grid-2">
        <div className="panel">
          <h2>Personal details</h2>
          <div className="stack">
            <label className="field">
              <span>Full name</span>
              <input type="text" value={user.name} readOnly />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" value={user.email} readOnly />
            </label>
            <label className="field">
              <span>Phone</span>
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>
            <label className="field">
              <span>Address</span>
              <input
                type="text"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
              />
            </label>
            <button className="primary" type="button" onClick={handleSaveUpdates}>
              Save updates
            </button>
          </div>
        </div>

        <div className="panel">
          <h2>Member summary</h2>
          <div className="summary">
            <div>
              <p className="eyebrow">Member since</p>
              <p>{user.memberSince}</p>
            </div>
            <div>
              <p className="eyebrow">Records on file</p>
              <p>{records.length}</p>
            </div>
            <div>
              <p className="eyebrow">Lab results</p>
              <p>{labs.length}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <h2>Medical records</h2>
            <span className="pill">Last 12 months</span>
          </div>
          <div className="list">
            {records.map((record) => (
              <div key={record.id} className="list-item">
                <div>
                  <h4>{record.name}</h4>
                  <p className="subtle">{record.provider}</p>
                </div>
                <span className="pill">{record.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Lab highlights</h2>
            <span className="pill">January 2026</span>
          </div>
          <div className="list">
            {labs.map((lab) => (
              <div key={lab.id} className="list-item">
                <div>
                  <h4>{lab.test}</h4>
                  <p className="subtle">{lab.date}</p>
                </div>
                <span className="pill">{lab.trend}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
