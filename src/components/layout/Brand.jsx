import { Link } from 'react-router-dom';

export default function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" onClick={onClick} aria-label="RusStudy home">
      <span className="brand-mark" aria-hidden="true">Ру</span>
      <span>
        <span className="brand-name">RusStudy</span>
        <span className="brand-tag">Travel Russian in 5 minutes</span>
      </span>
    </Link>
  );
}
