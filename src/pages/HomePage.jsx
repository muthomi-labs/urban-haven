import { Link } from 'react-router-dom';
import HomeCategories from '../components/HomeCategories';
import '../styles/home.css';

export default function HomePage({ store }) {
  return (
    <div className="home">
      <section className="hero">
        <p className="hero__eyebrow">Nairobi · Kenya</p>
        <h1 className="hero__title">
          Welcome to <span>Urban Haven</span>
        </h1>
        <p className="hero__tagline">
          {store?.tagline ||
            'Curated lifestyle essentials for the modern home'}
        </p>
        <p className="hero__description">
          {store?.description ||
            'Discover artisan textiles, thoughtful décor, and everyday pieces crafted for contemporary African living.'}
        </p>
        <div className="hero__actions">
          <Link to="/products" className="btn btn--primary">
            Browse collection
          </Link>
          <Link to="/admin" className="btn btn--ghost">
            Admin portal
          </Link>
        </div>
      </section>

      <HomeCategories />

      <section className="home-features" aria-label="Why Urban Haven">
        <article className="feature-card">
          <h3>Locally sourced</h3>
          <p>Products from Kenyan artisans and makers we know by name.</p>
        </article>
        <article className="feature-card">
          <h3>Style that tells a story</h3>
          <p>
            Every piece is chosen to turn your space into a reflection of how
            you live—not just what you own.
          </p>
        </article>
        <article className="feature-card">
          <h3>Admin-ready</h3>
          <p>Staff can add inventory and update prices in real time.</p>
        </article>
      </section>
    </div>
  );
}
