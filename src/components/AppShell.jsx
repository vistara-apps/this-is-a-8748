import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  Home, 
  Video, 
  ShoppingBag, 
  Users, 
  User, 
  Menu, 
  X,
  Zap,
  Globe
} from 'lucide-react';

export function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Video Creator', href: '/create', icon: Video },
    { name: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
    { name: 'Collaborate', href: '/collaborate', icon: Users },
    { name: 'Profile', href: '/profile', icon: User },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Sidebar */}
      <div className={`${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } fixed inset-y-0 left-0 z-50 w-64 bg-dark-surface border-r border-dark-border transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        
        {/* Logo */}
        <div className="flex items-center h-16 px-6 border-b border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold glow-text">DVCN</h1>
              <p className="text-xs text-dark-text-secondary">Decentralized Video Network</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-3">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`${
                      isActive(item.href)
                        ? 'bg-primary/20 text-cyan-400 border-r-2 border-cyan-400'
                        : 'text-dark-text-secondary hover:text-dark-text hover:bg-dark-border'
                    } group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className={`${
                      isActive(item.href) ? 'text-cyan-400' : 'text-dark-text-secondary group-hover:text-dark-text'
                    } mr-3 h-5 w-5 transition-colors duration-200`} />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* DID Status */}
        <div className="absolute bottom-6 left-3 right-3">
          <div className="bg-dark-bg/50 rounded-lg p-3 border border-dark-border">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-dark-text-secondary">DID Connected</span>
            </div>
            <p className="text-xs text-cyan-400 mt-1 font-mono">
              did:ethr:0x1234...
            </p>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-dark-surface border-b border-dark-border h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-dark-text hover:bg-dark-border"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-dark-text-secondary">
              <Globe className="w-4 h-4" />
              <span>Base Network</span>
            </div>
            <ConnectButton />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-dark-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}