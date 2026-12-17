import { Info, TriangleAlert } from 'lucide-react';

export default function Notice({ tone = 'info', children }) {
  const Icon = tone === 'warn' ? TriangleAlert : Info;
  return (
    <div className={`notice ${tone === 'warn' ? 'notice-warn' : ''}`} role={tone === 'warn' ? 'alert' : 'note'}>
      <Icon size={16} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
