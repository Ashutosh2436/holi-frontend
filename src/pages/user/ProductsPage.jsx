import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import API from '../../services/api';

const ProductsPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);

    const [filters, setFilters] = useState({
        category: searchParams.get('category') || '',
        minPrice: '', maxPrice: '',
        sort: 'createdAt', search: searchParams.get('s') || '',
        page: 1,
    });

    useEffect(() => {
        API.get('/categories').then(r => setCategories(r.data));
    }, []);

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        if (filters.category) params.set('category', filters.category);
        if (filters.minPrice) params.set('minPrice', filters.minPrice);
        if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
        if (filters.sort) params.set('sort', filters.sort);
        if (filters.search) params.set('search', filters.search);
        params.set('page', filters.page);
        params.set('limit', 12);

        API.get(`/products?${params}`)
            .then(r => { setProducts(r.data.products); setTotal(r.data.total); })
            .finally(() => setLoading(false));
    }, [filters]);

    const setFilter = (key, val) => setFilters(f => ({ ...f, [key]: val, page: 1 }));

    return (
        <div className="min-h-screen bg-[#0a0a1a] text-white">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
                <div className="mb-8">
                    <h1 className="section-title text-left mb-1">All Products</h1>
                    <p className="text-white/50">{total} products found</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Filters */}
                    <aside className="lg:w-64 space-y-6">
                        <div className="card p-5">
                            <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><SlidersHorizontal size={16} /> Filters</h3>

                            {/* Search */}
                            <div className="mb-4">
                                <label className="text-white/60 text-sm mb-2 block">Search</label>
                                <input className="input-field text-sm" placeholder="Search products..."
                                    value={filters.search} onChange={e => setFilter('search', e.target.value)} />
                            </div>

                            {/* Category */}
                            <div className="mb-4">
                                <label className="text-white/60 text-sm mb-2 block">Category</label>
                                <select className="input-field text-sm" value={filters.category} onChange={e => setFilter('category', e.target.value)}>
                                    <option value="">All Categories</option>
                                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                                </select>
                            </div>

                            {/* Price Range */}
                            <div className="mb-4">
                                <label className="text-white/60 text-sm mb-2 block">Price Range (₹)</label>
                                <div className="flex gap-2">
                                    <input className="input-field text-sm" placeholder="Min" type="number"
                                        value={filters.minPrice} onChange={e => setFilter('minPrice', e.target.value)} />
                                    <input className="input-field text-sm" placeholder="Max" type="number"
                                        value={filters.maxPrice} onChange={e => setFilter('maxPrice', e.target.value)} />
                                </div>
                            </div>

                            <button onClick={() => setFilters({ category: '', minPrice: '', maxPrice: '', sort: 'createdAt', search: '', page: 1 })}
                                className="w-full btn-secondary text-sm py-2">Clear Filters</button>
                        </div>
                    </aside>

                    {/* Products */}
                    <div className="flex-1">
                        {/* Sort Bar */}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <ArrowUpDown size={16} className="text-white/50" />
                                <select className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-400"
                                    value={filters.sort} onChange={e => setFilter('sort', e.target.value)}>
                                    <option value="createdAt">Newest First</option>
                                    <option value="price_asc">Price: Low to High</option>
                                    <option value="price_desc">Price: High to Low</option>
                                    <option value="rating">Top Rated</option>
                                </select>
                            </div>
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="card h-72 animate-pulse bg-white/5" />
                                ))}
                            </div>
                        ) : products.length === 0 ? (
                            <div className="text-center py-20">
                                <div className="text-6xl mb-4">😔</div>
                                <p className="text-white/50 text-lg">No products found. Try different filters!</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map(p => <ProductCard key={p._id} product={p} />)}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProductsPage;
