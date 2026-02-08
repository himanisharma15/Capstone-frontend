import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  fetchAppointments,
  fetchLabResults,
  fetchRecords,
  fetchVitals,
} from "../api/api";
import { useAuth } from "../context/AuthContext";

const VitalsChart = lazy(() => import("../components/VitalsChart"));

export default function Dashboard() {
  const { user } = useAuth();
  const {
    data: appointments = [],
    isLoading: loadingAppointments,
    isError: appointmentsError,
  } = useQuery({ queryKey: ["appointments"], queryFn: fetchAppointments });
  const {
    data: records = [],
    isLoading: loadingRecords,
    isError: recordsError,
  } = useQuery({ queryKey: ["records"], queryFn: fetchRecords });
  const {
    data: vitals = [],
    isLoading: loadingVitals,
    isError: vitalsError,
  } = useQuery({ queryKey: ["vitals"], queryFn: fetchVitals });
  const {
    data: labs = [],
    isLoading: loadingLabs,
    isError: labsError,
  } = useQuery({ queryKey: ["labs"], queryFn: fetchLabResults });

  const upcoming = appointments.find((item) => item.status === "Upcoming");
  const upcomingCount = appointments.filter(
    (item) => item.status === "Upcoming"
  ).length;

  return (
    <div className="page dashboard">
      <section className="hero">
        <div>
          <p className="eyebrow">Good afternoon, {user?.name}</p>
          <h1>Your care, organized in one view</h1>
          <p className="subtle">
            Track appointments, monitor vitals, and stay on top of lab results.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="primary" to="/search">
            Find a doctor
          </Link>
          <Link className="ghost" to="/book">
            Book follow-up
          </Link>
        </div>
      </section>

      <section className="stat-grid">
        <div className="stat">
          <p>Upcoming visits</p>
          <h3>{upcomingCount}</h3>
          <span>Next 30 days</span>
        </div>
        <div className="stat">
          <p>Medical records</p>
          <h3>{records.length}</h3>
          <span>Last 12 months</span>
        </div>
        <div className="stat">
          <p>Lab results</p>
          <h3>{labs.length}</h3>
          <span>Latest updates</span>
        </div>
      </section>

      <section className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <h2>Upcoming appointment</h2>
            <Link to="/appointments">View all</Link>
          </div>
          {loadingAppointments ? (
            <p role="status">Loading appointment...</p>
          ) : appointmentsError ? (
            <p role="alert">Unable to load appointments.</p>
          ) : upcoming ? (
            <div className="appointment-card">
              <div>
                <h3>{upcoming.doctor}</h3>
                <p className="subtle">
                  {upcoming.specialty} · {upcoming.location}
                </p>
              </div>
              <div className="appointment-time">
                <span>{upcoming.date}</span>
                <strong>{upcoming.time}</strong>
              </div>
            </div>
          ) : (
            <p className="subtle">No upcoming visits yet.</p>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Vitals snapshot</h2>
            <span className="pill">Last 4 weeks</span>
          </div>
          {loadingVitals ? (
            <p role="status">Loading vitals...</p>
          ) : vitalsError ? (
            <p role="alert">Unable to load vitals.</p>
          ) : (
            <Suspense fallback={<p role="status">Loading chart...</p>}>
              <VitalsChart data={vitals} />
            </Suspense>
          )}
        </div>
      </section>

      <section className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <h2>Latest lab results</h2>
            <span className="pill">Auto-synced</span>
          </div>
          {loadingLabs ? (
            <p role="status">Loading labs...</p>
          ) : labsError ? (
            <p role="alert">Unable to load labs.</p>
          ) : (
            <div className="list">
              {labs.map((lab) => (
                <div key={lab.id} className="list-item">
                  <div>
                    <h4>{lab.test}</h4>
                    <p className="subtle">{lab.date}</p>
                  </div>
                  <span className="pill">{lab.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Medical records</h2>
            <Link to="/profile">View history</Link>
          </div>
          {loadingRecords ? (
            <p role="status">Loading records...</p>
          ) : recordsError ? (
            <p role="alert">Unable to load records.</p>
          ) : (
            <div className="list">
              {records.slice(0, 3).map((record) => (
                <div key={record.id} className="list-item">
                  <div>
                    <h4>{record.name}</h4>
                    <p className="subtle">{record.provider}</p>
                  </div>
                  <span className="pill">{record.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
