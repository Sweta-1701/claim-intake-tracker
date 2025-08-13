import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale } from 'chart.js';
Chart.register(BarElement, CategoryScale, LinearScale);
export default function Dashboard() {
  const [claims, setClaims] = useState([]);
  useEffect(() => {
    fetch('/api/claims').then(res => res.json()).then(data => setClaims(data));
  }, []);
  const statusCounts = claims.reduce((acc, claim) => {
    acc[claim.status] = (acc[claim.status] || 0) + 1;
    return acc;
  }, {});
  const data = {
    labels: Object.keys(statusCounts),
    datasets: [{ label: 'Claim Status Count', data: Object.values(statusCounts), backgroundColor: 'teal' }]
  };
  return (
    <div>
      <h2>Claim Status Overview</h2>
      <Bar data={data} />
      <ul>
        {claims.map((claim, i) => (
          <li key={i}>{claim.name} - {claim.issueType} - {claim.status}</li>
        ))}
      </ul>
    </div>
  );
}
