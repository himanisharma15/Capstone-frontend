import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { fetchAppointments } from "../api/api";

export default function Appointments() {
  const navigate = useNavigate();
  const {
    data: appointments = [],
    isLoading,
    isError,
  } = useQuery({ queryKey: ["appointments"], queryFn: fetchAppointments });

  const now = Date.now();
  const [upcoming, past] = useMemo(() => {
    const upcomingList = [];
    const pastList = [];
    appointments.forEach((item) => {
      const appointmentDate = new Date(`${item.date}T${item.time}`).getTime();
      if (appointmentDate >= now) {
        upcomingList.push(item);
      } else {
        pastList.push(item);
      }
    });
    return [upcomingList, pastList];
  }, [appointments, now]);

  return (
    <div className="page appointments">
      <header className="page-header">
        <div>
          <h1>Appointments</h1>
          <p className="subtle">
            Review upcoming visits and your appointment history.
          </p>
        </div>
        <button 
          className="primary" 
          type="button"
          onClick={() => navigate('/search')}
        >
          + Book New Appointment
        </button>
      </header>

      {isLoading ? (
        <p role="status">Loading appointments...</p>
      ) : isError ? (
        <p role="alert">Unable to load appointments.</p>
      ) : (
        <div className="stack">
          <section className="panel">
            <div className="panel-header">
              <h2>Upcoming</h2>
              <span className="pill">{upcoming.length}</span>
            </div>
            {upcoming.length ? (
              <div className="list">
                {upcoming.map((appointment) => (
                  <article key={appointment.id} className="appointment-row">
                    <div>
                      <h3>{appointment.doctor}</h3>
                      <p className="subtle">
                        {appointment.specialty} · {appointment.location}
                      </p>
                    </div>
                    <div className="appointment-time">
                      <span>{appointment.date}</span>
                      <strong>{appointment.time}</strong>
                    </div>
                    <span className="pill">{appointment.status}</span>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state-compact">
                <p className="subtle">No upcoming appointments.</p>
                <button 
                  className="secondary" 
                  type="button"
                  onClick={() => navigate('/search')}
                  style={{ marginTop: '12px' }}
                >
                  Find a Doctor
                </button>
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-header">
              <h2>Past visits</h2>
              <span className="pill">{past.length}</span>
            </div>
            {past.length ? (
              <div className="list">
                {past.map((appointment) => (
                  <article key={appointment.id} className="appointment-row">
                    <div>
                      <h3>{appointment.doctor}</h3>
                      <p className="subtle">
                        {appointment.specialty} · {appointment.location}
                      </p>
                    </div>
                    <div className="appointment-time">
                      <span>{appointment.date}</span>
                      <strong>{appointment.time}</strong>
                    </div>
                    <span className="pill">{appointment.status}</span>
                  </article>
                ))}
              </div>
            ) : (
              <p className="subtle">No past visits yet.</p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
