export default function VitalsChart({ data }) {
  const maxSystolic = Math.max(...data.map((point) => point.systolic), 140);

  return (
    <div className="chart" role="img" aria-label="Blood pressure trend chart">
      <div className="chart-grid">
        {data.map((point) => {
          const height = (point.systolic / maxSystolic) * 100;
          return (
            <div key={point.date} className="chart-bar">
              <div className="bar" style={{ height: `${height}%` }} />
              <span>{point.date.slice(5)}</span>
            </div>
          );
        })}
      </div>
      <p className="chart-legend">Systolic blood pressure (mmHg)</p>
    </div>
  );
}
