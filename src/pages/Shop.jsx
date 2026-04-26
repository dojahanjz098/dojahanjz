import { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import { products } from '../data/products';
import BackButton from '../components/BackButton';
import { formatPrice } from '../utils/formatPrice';

const categories = ['All', 'Abaya', 'Kaftan', 'Shawl', 'Set'];
const colors = ['All', 'Black', 'Beige', 'Brown', 'Pink', 'Gray'];
const sizes = ['All', 'S', 'M', 'L', 'XL'];

const Shop = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const newParam = searchParams.get('new');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(categoryParam || 'All');
  const [price, setPrice] = useState(20000);
  const [colorFilter, setColorFilter] = useState('All');
  const [sizeFilter, setSizeFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Shop | Dojahan';
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (categoryParam) {
      setCategory(categoryParam);
    }
  }, [categoryParam]);

  // Randomize product display
  const randomizedProducts = useMemo(() => {
    return Array.isArray(products) ? [...products].sort(() => Math.random() - 0.5) : [];
  }, [products]);

  // Use actual product categories from data
  const categorizedProducts = useMemo(() => {
    return randomizedProducts.map((product) => ({
      ...product,
      category: product.category || 'Abaya',
    }));
  }, [randomizedProducts]);

  const filteredProducts = useMemo(() => {
    return categorizedProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || product.category === category;
      const matchesPrice = product.price <= price;
      const matchesColor = colorFilter === 'All' || (product.colors || []).includes(colorFilter);
      const matchesSize = sizeFilter === 'All' || (product.sizes || []).includes(sizeFilter);
      const matchesNew = newParam !== 'true' || product.isNew;
      
      return matchesSearch && matchesCategory && matchesPrice && matchesColor && matchesSize && matchesNew;
    });
  }, [search, category, price, colorFilter, sizeFilter, categorizedProducts, newParam]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setPrice(20000);
    setColorFilter('All');
    setSizeFilter('All');
  };

  const hasActiveFilters = search || category !== 'All' || price !== 20000 || colorFilter !== 'All' || sizeFilter !== 'All';

  return (
    <div className="bg-white text-slate-900 pt-4 md:pt-8">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <BackButton title="Shop" />
            <p className="mt-2 max-w-2xl text-xs md:text-base text-gray-600">
              Discover refined abayas and hijabs with premium details and luxurious fabrics.
            </p>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center justify-center rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-sm transition hover:border-black hover:bg-gray-50"
            >
              Filter
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-[280px_1fr]">
          <aside className="hidden rounded-3xl border border-gray-200 bg-gray-50 p-6 xl:block">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-slate-700">Search</label>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search collection"
                  className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Category</p>
                <div className="mt-4 space-y-3">
                  {categories.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setCategory(option)}
                      className={`block w-full rounded-3xl px-4 py-3 text-left text-sm transition ${category === option ? 'bg-black text-white' : 'bg-white text-slate-700 hover:bg-gray-100'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Color</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {colors.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setColorFilter(option)}
                      className={`rounded-full px-4 py-2 text-xs transition ${colorFilter === option ? 'bg-black text-white' : 'bg-white text-slate-700 hover:bg-gray-100 border border-gray-200'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Size</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {sizes.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSizeFilter(option)}
                      className={`rounded-full px-4 py-2 text-xs transition ${sizeFilter === option ? 'bg-black text-white' : 'bg-white text-slate-700 hover:bg-gray-100 border border-gray-200'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                  <span>Max price</span>
                  <span>{formatPrice(price)}</span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="20000"
                  step="500"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="mt-4 w-full accent-black"
                />
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="w-full rounded-full border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          <div>
            {showFilters && (
              <div className="mb-6 rounded-3xl border border-gray-200 bg-gray-50 p-6 xl:hidden">
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Search</label>
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search collection"
                      className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Category</p>
                    <div className="mt-4 space-y-3">
                      {categories.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setCategory(option)}
                          className={`block w-full rounded-3xl px-4 py-3 text-left text-sm transition ${category === option ? 'bg-black text-white' : 'bg-white text-slate-700 hover:bg-gray-100'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Color</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {colors.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setColorFilter(option)}
                          className={`rounded-full px-4 py-2 text-xs transition ${colorFilter === option ? 'bg-black text-white' : 'bg-white text-slate-700 hover:bg-gray-100 border border-gray-200'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Size</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {sizes.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSizeFilter(option)}
                          className={`rounded-full px-4 py-2 text-xs transition ${sizeFilter === option ? 'bg-black text-white' : 'bg-white text-slate-700 hover:bg-gray-100 border border-gray-200'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                      <span>Max price</span>
                      <span>{formatPrice(price)}</span>
                    </div>
                    <input
                      type="range"
                      min="2000"
                      max="20000"
                      step="500"
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="mt-4 w-full accent-black"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    className="w-full rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
                  >
                    Apply filters
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-b border-gray-100 pb-4 md:pb-6">
              <div>
                <p className="text-[10px] md:text-sm uppercase tracking-[0.3em] text-gray-500">All Products</p>
                <h2 className="mt-1 text-xl md:text-3xl font-heading font-semibold text-black">Shop collection</h2>
              </div>
              <p className="text-xs text-gray-500">{filteredProducts.length} items</p>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : filteredProducts.length === 0 ? (
              <div className="mt-12 rounded-3xl border border-gray-100 bg-gray-50 p-8 md:p-16 text-center">
                <svg className="mx-auto mb-4 h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" />
                </svg>
                <p className="text-lg md:text-xl font-semibold text-black">No products found</p>
                <p className="mt-2 text-xs md:text-sm text-gray-600">Try adjusting your filters or search terms.</p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-8 inline-flex rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
                  >
                    Clear Filters
                  </button>
                )}
                <Link
                  to="/shop"
                  className="mt-8 ml-4 inline-flex rounded-full border border-gray-300 bg-white px-8 py-3 text-sm font-semibold text-black transition hover:bg-gray-50"
                >
                  View All Products
                </Link>
              </div>
            ) : (
              <div className="mt-6 md:mt-8 grid gap-4 md:gap-8 grid-cols-2 md:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Shop;
