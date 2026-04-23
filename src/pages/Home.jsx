// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <h1>Billary x Kentrelle</h1>
          <p>Where architecture meets couture. The new language of luxury.</p>
          <Link to="/products" className="btn-primary">Discover Collection</Link>
        </div>
      </section>
      <section className="container featured">
        <h2 className="section-title">Editor's Pick</h2>
        <div className="product-grid">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;