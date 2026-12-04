/**
 * Footer
 *
 * Simple site footer crediting TheMealDB for the free recipe data.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          Built with React &amp; Vite · Recipe data powered by{' '}
          <a
            href="https://www.themealdb.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            TheMealDB
          </a>
        </p>
      </div>
    </footer>
  );
}
