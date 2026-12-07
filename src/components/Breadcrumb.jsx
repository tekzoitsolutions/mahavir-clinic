import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/" className="breadcrumb__link">
        <Home size={14} />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <span key={item.label} className="breadcrumb__segment">
          <ChevronRight size={14} className="breadcrumb__sep" />
          {item.path && idx < items.length - 1 ? (
            <Link to={item.path} className="breadcrumb__link">
              {item.label}
            </Link>
          ) : (
            <span className="breadcrumb__current" aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
