import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  Plus, 
  TrendingUp, 
  DollarSign, 
  Eye, 
  Download,
  Star,
  Clock,
  Users,
  Video
} from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function Dashboard() {
  const [showPaywall, setShowPaywall] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const stats = [
    { name: 'Total Videos', value: '24', icon: Video, change: '+12%' },
    { name: 'Total Views', value: '45.2K', icon: Eye, change: '+18%' },
    { name: 'Earnings', value: '$1,234', icon: DollarSign, change: '+23%' },
    { name: 'Collaborators', value: '12', icon: Users, change: '+5%' },
  ];

  const recentProjects = [
    { id: 1, title: 'Product Launch Video', status: 'completed', views: '1.2K', earnings: '$156' },
    { id: 2, title: 'Brand Story', status: 'processing', views: '0', earnings: '$0' },
    { id: 3, title: 'Tutorial Series', status: 'completed', views: '3.4K', earnings: '$425' },
  ];

  const trendingTemplates = [
    { id: 1, name: 'Tech Startup Pitch', price: '$29', rating: 4.8, sales: 234 },
    { id: 2, name: 'Product Demo', price: '$19', rating: 4.9, sales: 156 },
    { id: 3, name: 'Social Media Ad', price: '$15', rating: 4.7, sales: 89 },
  ];

  const handlePaywallClick = async () => {
    try {
      await createSession();
      setPaid(true);
      setShowPaywall(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Welcome back!</h1>
          <p className="text-dark-text-secondary mt-1">Create, own, and monetize your content</p>
        </div>
        <Link to="/create" className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Create Video</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Icon className="h-8 w-8 text-cyan-400" />
                </div>
                <div className="ml-4 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-dark-text-secondary truncate">
                      {stat.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-dark-text">
                        {stat.value}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-400">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Premium Features Paywall */}
      {!paid && (
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="flex-1 mb-4 sm:mb-0">
              <h3 className="text-xl font-semibold text-dark-text mb-2">
                Unlock Premium Analytics
              </h3>
              <p className="text-dark-text-secondary">
                Get detailed insights, advanced templates, and priority rendering for just $0.001
              </p>
            </div>
            <button
              onClick={handlePaywallClick}
              className="btn-primary animate-pulse-glow"
            >
              Unlock Now - $0.001
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Projects */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-dark-text">Recent Projects</h2>
            <Link to="/create" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {recentProjects.map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-8 bg-gradient-to-r from-primary to-accent rounded flex items-center justify-center">
                    <Play className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-dark-text">{project.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-dark-text-secondary">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        project.status === 'completed' 
                          ? 'bg-green-400/20 text-green-400' 
                          : 'bg-yellow-400/20 text-yellow-400'
                      }`}>
                        {project.status}
                      </span>
                      <span>{project.views} views</span>
                      <span>{project.earnings} earned</span>
                    </div>
                  </div>
                </div>
                <Download className="w-5 h-5 text-dark-text-secondary hover:text-dark-text cursor-pointer" />
              </div>
            ))}
          </div>
        </div>

        {/* Trending Templates */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-dark-text">Trending Templates</h2>
            <Link to="/marketplace" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
              Browse all
            </Link>
          </div>
          <div className="space-y-4">
            {trendingTemplates.map((template) => (
              <div key={template.id} className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border hover:border-cyan-400/50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-8 bg-gradient-to-r from-cyan-400 to-primary rounded"></div>
                  <div>
                    <h3 className="font-medium text-dark-text">{template.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-dark-text-secondary">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span>{template.rating}</span>
                      <span>•</span>
                      <span>{template.sales} sales</span>
                    </div>
                  </div>
                </div>
                <span className="font-semibold text-cyan-400">{template.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      {paid && (
        <div className="card">
          <h2 className="text-xl font-semibold text-dark-text mb-6">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-dark-bg rounded-lg border border-dark-border">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <div className="flex-1">
                <p className="text-dark-text">Your video "Product Launch" earned $25 in royalties</p>
                <p className="text-sm text-dark-text-secondary">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-dark-bg rounded-lg border border-dark-border">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <div className="flex-1">
                <p className="text-dark-text">Template "Tech Pitch" was purchased by @creator123</p>
                <p className="text-sm text-dark-text-secondary">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-dark-bg rounded-lg border border-dark-border">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <div className="flex-1">
                <p className="text-dark-text">New collaboration request from @partner_studio</p>
                <p className="text-sm text-dark-text-secondary">6 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}