/**
 * StatusMessage
 *
 * Reusable feedback component for the three non-happy states every data-driven
 * page needs to handle:
 *  - `type="loading"` -> animated spinner while waiting for the API
 *  - `type="error"`   -> friendly error message when a request fails
 *  - `type="empty"`   -> helpful message when a search/list has 0 items
 *
 * @param {{
 *   type?: 'loading' | 'error' | 'empty',
 *   title?: string,
 *   message?: string,
 *   children?: React.ReactNode
 * }} props
 */
export default function StatusMessage({
  type = 'empty',
  title,
  message,
  children,
}) {
  if (type === 'loading') {
    return (
      <div className="status-message" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p className="status-text">{message || 'Loading delicious recipes...'}</p>
      </div>
    );
  }

  const icon = type === 'error' ? '⚠️' : '🍽️';

  return (
    <div
      className={`status-message status-${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <span className="status-icon" aria-hidden="true">
        {icon}
      </span>
      {title && <h2 className="status-title">{title}</h2>}
      {message && <p className="status-text">{message}</p>}
      {children && <div className="status-actions">{children}</div>}
    </div>
  );
}
