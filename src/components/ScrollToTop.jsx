import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop
 *
 * Single-page apps don't reload the browser when you click a link, so the
 * scroll position stays wherever it was on the previous page. This helper
 * component watches `pathname` and scrolls back to the top on every route
 * change. It renders `null` because it has no visual UI of its own.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}
