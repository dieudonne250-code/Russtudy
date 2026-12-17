import Card from './Card.jsx';

export default function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <Card className="stat">
      {Icon && <div className="stat-icon"><Icon size={20} aria-hidden="true" /></div>}
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {hint && <div className="stat-hint">{hint}</div>}
      </div>
    </Card>
  );
}
