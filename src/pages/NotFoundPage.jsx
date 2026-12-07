import { Link } from 'react-router-dom';
import StatusMessage from '../components/StatusMessage';

/**
 * NotFoundPage
 *
 * Shown whenever the URL doesn't match any <Route> in App.jsx (path="*").
 */
export default function NotFoundPage() {
  return (
    <div className="page not-found-page">
      <StatusMessage
        type="empty"
        title="404 — Page Not Found"
        message="Looks like this page isn't on the menu. Let's head back to the kitchen!"
      >
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </StatusMessage>
    </div>
  );
}
