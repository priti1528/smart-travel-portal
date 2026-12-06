import { Link } from "react-router-dom";

export default function EmptyState({ icon = "🔎", title, message, actionLabel, actionTo, onAction }) {
  return (
    <div className="no-results">
      <div className="no-results-icon">{icon}</div>
      <h3>{title}</h3>
      {message && <p>{message}</p>}

      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn small">{actionLabel}</Link>
      )}
      {actionLabel && onAction && (
        <button type="button" className="btn small" onClick={onAction}>{actionLabel}</button>
      )}
    </div>
  );
}