import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-gradient-to-b from-[#eaf5fe] to-white px-4 py-16">
      <div className="max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-[#022ac0]">404</p>
        <h1
          className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl"
          style={{ color: '#032d60' }}
        >
          Page not found.
        </h1>
        <p className="mt-4 text-base leading-7 text-[#444]">
          We couldn’t find the page you’re looking for. Explore our products, customer stories, or
          return to the Salesforce homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-full bg-[#066afe] px-7 py-3 font-display text-sm font-semibold text-white no-underline hover:bg-[#0155cc]"
            style={{ color: '#ffffff' }}
          >
            Go to Homepage
          </Link>
          <Link
            to="/products"
            className="rounded-full border border-[#032d60] px-7 py-3 font-display text-sm font-semibold text-[#032d60] no-underline hover:bg-[#eaf5fe]"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </main>
  );
}
