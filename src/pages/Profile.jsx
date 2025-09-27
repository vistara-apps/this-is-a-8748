import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Shield, 
  CreditCard, 
  Bell, 
  Key,
  Edit,
  Camera,
  Download,
  Eye,
  Star,
  DollarSign,
  TrendingUp
} from 'lucide-react';

export function Profile() {
  const [activeTab, setActiveTab] = useState('overview');

  const userStats = [
    { name: 'Videos Created', value: '24', icon: Download },
    { name: 'Total Views', value: '45.2K', icon: Eye },
    { name: 'Average Rating', value: '4.8', icon: Star },
    { name: 'Earnings', value: '$1,234', icon: DollarSign },
  ];

  const recentVideos = [
    { id: 1, title: 'Product Launch Video', views: '1.2K', earnings: '$156', rating: 4.9 },
    { id: 2, title: 'Brand Story', views: '892', earnings: '$78', rating: 4.7 },
    { id: 3, title: 'Tutorial Series', views: '3.4K', earnings: '$425', rating: 4.8 },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face"
              alt="Profile"
              className="w-24 h-24 rounded-full border-4 border-cyan-400/20"
            />
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white hover:bg-primary-600 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-dark-text">Alex Creator</h1>
              <span className="px-3 py-1 bg-green-400/20 text-green-400 rounded-full text-sm font-medium">
                Pro Member
              </span>
            </div>
            <p className="text-dark-text-secondary mb-4">
              Professional video creator specializing in tech and business content
            </p>
            
            {/* DID Info */}
            <div className="bg-dark-bg/50 rounded-lg p-3 border border-dark-border">
              <div className="flex items-center space-x-2 mb-2">
                <Shield className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium text-dark-text">Verified DID</span>
              </div>
              <p className="text-xs text-cyan-400 font-mono">
                did:ethr:0x1234567890abcdef1234567890abcdef12345678
              </p>
            </div>
          </div>

          <button className="btn-secondary flex items-center space-x-2">
            <Edit className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-dark-border">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', name: 'Overview', icon: TrendingUp },
            { id: 'settings', name: 'Settings', icon: Settings },
            { id: 'billing', name: 'Billing', icon: CreditCard },
            { id: 'security', name: 'Security', icon: Shield },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-dark-text-secondary hover:text-dark-text hover:border-dark-border'
                } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {userStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.name} className="card text-center">
                  <Icon className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-dark-text mb-1">{stat.value}</div>
                  <div className="text-sm text-dark-text-secondary">{stat.name}</div>
                </div>
              );
            })}
          </div>

          {/* Recent Videos */}
          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-6">Recent Videos</h2>
            <div className="space-y-4">
              {recentVideos.map((video) => (
                <div key={video.id} className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-10 bg-gradient-to-r from-primary to-accent rounded flex items-center justify-center">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-dark-text">{video.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-dark-text-secondary">
                        <span>{video.views} views</span>
                        <span>{video.earnings} earned</span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-400 fill-current" />
                          <span>{video.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="text-cyan-400 hover:text-cyan-300">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-6">Profile Settings</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Display Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Alex Creator"
                    className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="alex@example.com"
                    className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-text mb-2">
                  Bio
                </label>
                <textarea
                  rows={3}
                  defaultValue="Professional video creator specializing in tech and business content"
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-6">Preferences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-dark-text">Email Notifications</h3>
                  <p className="text-sm text-dark-text-secondary">Receive updates about your account</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-dark-border peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-400/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-dark-text">Marketing Communications</h3>
                  <p className="text-sm text-dark-text-secondary">Receive tips and product updates</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-dark-border peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-400/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-6">Current Plan</h2>
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-primary/20">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-dark-text">Pro Plan</h3>
                  <p className="text-dark-text-secondary">Unlimited video generation and premium features</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-cyan-400">$30</div>
                  <div className="text-sm text-dark-text-secondary">per month</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-6">Payment Method</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
                    VISA
                  </div>
                  <div>
                    <p className="font-medium text-dark-text">•••• •••• •••• 4242</p>
                    <p className="text-sm text-dark-text-secondary">Expires 12/25</p>
                  </div>
                </div>
                <button className="text-cyan-400 hover:text-cyan-300">
                  <Edit className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-6">Decentralized Identity</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-green-400/20">
                <div className="flex items-center space-x-3">
                  <Shield className="w-6 h-6 text-green-400" />
                  <div>
                    <p className="font-medium text-dark-text">DID Verified</p>
                    <p className="text-sm text-green-400">Your identity is secured on the blockchain</p>
                  </div>
                </div>
                <button className="btn-secondary">
                  View Details
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-6">Account Security</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-dark-text">Two-Factor Authentication</h3>
                  <p className="text-sm text-dark-text-secondary">Add an extra layer of security</p>
                </div>
                <button className="btn-primary">
                  <Key className="w-4 h-4 mr-2" />
                  Enable
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-dark-text">Login Activity</h3>
                  <p className="text-sm text-dark-text-secondary">Monitor your account access</p>
                </div>
                <button className="btn-secondary">
                  View Activity
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}