import React from 'react';
import { Play, Star, ShoppingCart } from 'lucide-react';

export function TemplateSelector({ selectedTemplate, onSelectTemplate }) {
  const templates = [
    {
      id: 1,
      name: 'Product Launch',
      description: 'Perfect for showcasing new products with dynamic animations',
      preview: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      price: 'Free',
      rating: 4.8,
      duration: '30s',
      category: 'Business'
    },
    {
      id: 2,
      name: 'Social Media Ad',
      description: 'Optimized for social platforms with engaging transitions',
      preview: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
      price: '$19',
      rating: 4.9,
      duration: '15s',
      category: 'Marketing'
    },
    {
      id: 3,
      name: 'Tech Presentation',
      description: 'Clean and professional template for tech companies',
      preview: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop',
      price: '$29',
      rating: 4.7,
      duration: '60s',
      category: 'Corporate'
    },
    {
      id: 4,
      name: 'Brand Story',
      description: 'Tell your brand story with cinematic flair',
      preview: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=300&fit=crop',
      price: '$39',
      rating: 4.6,
      duration: '90s',
      category: 'Branding'
    },
    {
      id: 5,
      name: 'Tutorial Video',
      description: 'Educational template with clear step-by-step layout',
      preview: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      price: 'Free',
      rating: 4.5,
      duration: '120s',
      category: 'Education'
    },
    {
      id: 6,
      name: 'Event Promo',
      description: 'Exciting template for event announcements',
      preview: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
      price: '$25',
      rating: 4.8,
      duration: '45s',
      category: 'Events'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className={`cursor-pointer group transition-all duration-300 ${
              selectedTemplate?.id === template.id
                ? 'ring-2 ring-cyan-400 shadow-glow'
                : 'hover:shadow-glow hover:scale-105'
            }`}
          >
            <div className="bg-dark-surface border border-dark-border rounded-lg overflow-hidden">
              {/* Preview Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={template.preview}
                  alt={template.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Play className="w-12 h-12 text-white" />
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-2 left-2">
                  <span className="px-2 py-1 bg-dark-surface/80 text-xs text-cyan-400 rounded-full">
                    {template.category}
                  </span>
                </div>

                {/* Duration */}
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-1 bg-dark-surface/80 text-xs text-dark-text rounded-full">
                    {template.duration}
                  </span>
                </div>
              </div>

              {/* Template Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-dark-text group-hover:text-cyan-400 transition-colors">
                    {template.name}
                  </h3>
                  <span className={`font-bold ${
                    template.price === 'Free' ? 'text-green-400' : 'text-cyan-400'
                  }`}>
                    {template.price}
                  </span>
                </div>
                
                <p className="text-sm text-dark-text-secondary mb-3 line-clamp-2">
                  {template.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-dark-text-secondary">{template.rating}</span>
                  </div>
                  
                  {template.price !== 'Free' && (
                    <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}