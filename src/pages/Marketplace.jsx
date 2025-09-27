import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Star, 
  Download, 
  ShoppingCart, 
  Eye,
  Heart,
  TrendingUp,
  Grid,
  List
} from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function Marketplace() {
  const [viewMode, setViewMode] = useState('grid');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const { createSession } = usePaymentContext();

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'templates', name: 'Templates' },
    { id: 'assets', name: 'Media Assets' },
    { id: 'music', name: 'Music' },
    { id: 'graphics', name: 'Graphics' },
  ];

  const items = [
    {
      id: 1,
      name: 'Modern Product Launch Template',
      type: 'template',
      price: '$29',
      originalPrice: '$49',
      rating: 4.8,
      sales: 234,
      preview: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      creator: 'StudioPro',
      description: 'Perfect for showcasing new products with dynamic animations and modern design.',
      tags: ['business', 'product', 'modern', 'animated'],
      featured: true
    },
    {
      id: 2,
      name: 'Cinematic Logo Reveal',
      type: 'template',
      price: '$39',
      rating: 4.9,
      sales: 156,
      preview: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
      creator: 'CreativeMax',
      description: 'Dramatic logo reveal with cinematic effects and professional transitions.',
      tags: ['logo', 'cinematic', 'reveal', 'professional']
    },
    {
      id: 3,
      name: 'Corporate Background Music Pack',
      type: 'music',
      price: '$19',
      rating: 4.7,
      sales: 89,
      preview: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop',
      creator: 'AudioCraft',
      description: '10 high-quality corporate background tracks for professional videos.',
      tags: ['corporate', 'background', 'professional', 'pack']
    },
    {
      id: 4,
      name: 'Social Media Assets Bundle',
      type: 'assets',
      price: '$15',
      rating: 4.6,
      sales: 178,
      preview: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=300&fit=crop',
      creator: 'DesignHub',
      description: 'Complete social media graphics bundle with icons, backgrounds, and overlays.',
      tags: ['social', 'graphics', 'bundle', 'icons']
    },
    {
      id: 5,
      name: 'Tech Presentation Template',
      type: 'template',
      price: '$25',
      rating: 4.8,
      sales: 67,
      preview: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop',
      creator: 'TechVisuals',
      description: 'Clean and modern template perfect for tech companies and startups.',
      tags: ['tech', 'presentation', 'clean', 'startup']
    },
    {
      id: 6,
      name: 'Motion Graphics Elements',
      type: 'assets',
      price: '$35',
      rating: 4.5,
      sales: 145,
      preview: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      creator: 'MotionWorks',
      description: 'Professional motion graphics elements including transitions and overlays.',
      tags: ['motion', 'graphics', 'transitions', 'professional']
    }
  ];

  const filteredItems = items.filter(item => {
    const matchesCategory = category === 'all' || item.type === category.slice(0, -1);
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handlePurchase = async (item) => {
    try {
      await createSession();
      // Handle successful purchase
      console.log('Purchased:', item.name);
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Marketplace</h1>
          <p className="text-dark-text-secondary mt-1">Discover and purchase premium video assets</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-text-secondary" />
          <input
            type="text"
            placeholder="Search templates, assets, music..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-dark-surface border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-3 bg-dark-surface border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none"
        >
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-3 bg-dark-surface border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none"
        >
          <option value="popular">Most Popular</option>
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>

        {/* View Mode */}
        <div className="flex border border-dark-border rounded-lg overflow-hidden">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-3 ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-dark-surface text-dark-text-secondary hover:text-dark-text'}`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-3 ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-dark-surface text-dark-text-secondary hover:text-dark-text'}`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Featured Items */}
      <div>
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-semibold text-dark-text">Featured Items</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.filter(item => item.featured).map(item => (
            <div key={item.id} className="card group hover:scale-105 transition-transform duration-300">
              <div className="relative">
                <img
                  src={item.preview}
                  alt={item.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="absolute top-2 left-2">
                  <span className="px-2 py-1 bg-accent text-white text-xs rounded-full font-medium">
                    Featured
                  </span>
                </div>
                <div className="absolute top-2 right-2 flex space-x-1">
                  <button className="p-2 bg-dark-surface/80 rounded-full text-dark-text hover:text-red-400 transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-dark-surface/80 rounded-full text-dark-text hover:text-cyan-400 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-dark-text group-hover:text-cyan-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-dark-text-secondary">by {item.creator}</p>
                </div>

                <p className="text-sm text-dark-text-secondary line-clamp-2">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-dark-text">{item.rating}</span>
                    </div>
                    <span className="text-sm text-dark-text-secondary">({item.sales} sales)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.originalPrice && (
                      <span className="text-sm text-dark-text-secondary line-through">
                        {item.originalPrice}
                      </span>
                    )}
                    <span className="font-bold text-cyan-400">{item.price}</span>
                  </div>
                </div>

                <button
                  onClick={() => handlePurchase(item)}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Purchase</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Items */}
      <div>
        <h2 className="text-xl font-semibold text-dark-text mb-6">
          All Items ({filteredItems.length})
        </h2>
        
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="card group hover:scale-105 transition-transform duration-300">
                <div className="relative">
                  <img
                    src={item.preview}
                    alt={item.name}
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-medium text-dark-text group-hover:text-cyan-400 transition-colors text-sm">
                    {item.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-dark-text">{item.rating}</span>
                    </div>
                    <span className="font-bold text-cyan-400 text-sm">{item.price}</span>
                  </div>

                  <button
                    onClick={() => handlePurchase(item)}
                    className="w-full bg-primary/20 text-cyan-400 py-2 rounded font-medium text-sm hover:bg-primary/30 transition-colors"
                  >
                    Purchase
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map(item => (
              <div key={item.id} className="card flex items-center space-x-4">
                <img
                  src={item.preview}
                  alt={item.name}
                  className="w-24 h-16 object-cover rounded-lg flex-shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-dark-text">{item.name}</h3>
                  <p className="text-sm text-dark-text-secondary">by {item.creator}</p>
                  <div className="flex items-center space-x-4 mt-1">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-dark-text">{item.rating}</span>
                    </div>
                    <span className="text-sm text-dark-text-secondary">{item.sales} sales</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="font-bold text-cyan-400">{item.price}</span>
                  <button
                    onClick={() => handlePurchase(item)}
                    className="btn-primary"
                  >
                    Purchase
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}