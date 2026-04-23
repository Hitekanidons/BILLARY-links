// src/pages/Products.jsx
import { useState, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Products = () => {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [filteredProducts, setFilteredProducts] = useState([]);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let result = [...products];
    if (search) {
      result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }
    if (sort === 'low-high') result.sort((a,b) => a.price - b.price);
    if (sort === 'high-low') result.sort((a,b) => b.price - a.price);
    setFilteredProducts(result);
  }, [search, category, sort]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container" style={{ marginTop: '48px' }}>
      <div className="filters-bar">
        <input 
          type="text" 
          placeholder="Search pieces..." 
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-input"
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(cat => <option key={cat}>{cat}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Default</option>
          <option value="low-high">Price: Low → High</option>
          <option value="high-low">Price: High → Low</option>
        </select>
      </div>
      <div className="product-grid">
        {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default Products;