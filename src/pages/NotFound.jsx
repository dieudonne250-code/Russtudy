import { Compass } from 'lucide-react';
import EmptyState from '../components/ui/EmptyState.jsx';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <div className="card">
      <EmptyState icon={Compass} title="Page not found" action={<Button to="/">Back to the dashboard</Button>}>
        <span className="ru">Извините</span>: we couldn’t find that page.
      </EmptyState>
    </div>
  );
}
