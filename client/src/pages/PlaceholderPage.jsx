import { Link, useLocation, useParams } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';

/**
 * Temporary destination for nav/footer links until real pages are built.
 */
function PlaceholderPage() {
  const { '*': splat } = useParams();
  const location = useLocation();
  const title = splat
    ? splat
        .split('/')
        .filter(Boolean)
        .map((part) => part.replace(/-/g, ' '))
        .join(' / ')
    : location.pathname;

  return (
    <main className="container-page section">
      <p className="font-display text-sf-teal mb-2 text-sm tracking-wider uppercase">
        Temporary preview route
      </p>
      <h1 className="text-display-2 text-sf-navy mb-3 capitalize">{title}</h1>
      <p className="text-lead mb-6 max-w-2xl">
        This destination has not been implemented in the clone yet. Explore the
        available pages from the navigation, or return to the homepage.
      </p>
      <Button as={Link} to="/" variant="primary" size="sm">
        Back to homepage
      </Button>
    </main>
  );
}

export default PlaceholderPage;
