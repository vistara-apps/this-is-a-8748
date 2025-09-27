import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  MessageCircle, 
  Share2, 
  Clock, 
  CheckCircle,
  UserPlus,
  Settings,
  Video,
  Eye,
  Edit
} from 'lucide-react';

export function Collaborate() {
  const [activeTab, setActiveTab] = useState('projects');

  const collaborationProjects = [
    {
      id: 1,
      name: 'Brand Campaign 2024',
      description: 'Multi-part video series for new product launch',
      status: 'active',
      members: [
        { id: 1, name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face', role: 'Director' },
        { id: 2, name: 'Mike Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', role: 'Editor' },
        { id: 3, name: 'Lisa Park', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', role: 'Designer' },
      ],
      progress: 65,
      deadline: '2024-02-15',
      lastActivity: '2 hours ago'
    },
    {
      id: 2,
      name: 'Tutorial Series',
      description: 'Educational content for platform users',
      status: 'planning',
      members: [
        { id: 4, name: 'David Lee', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', role: 'Lead' },
        { id: 5, name: 'Emma Wilson', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face', role: 'Writer' },
      ],
      progress: 25,
      deadline: '2024-03-01',
      lastActivity: '1 day ago'
    },
    {
      id: 3,
      name: 'Client Testimonials',
      description: 'Customer success stories compilation',
      status: 'review',
      members: [
        { id: 6, name: 'James Rodriguez', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', role: 'Producer' },
        { id: 7, name: 'Anna Thompson', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face', role: 'Editor' },
      ],
      progress: 90,
      deadline: '2024-01-20',
      lastActivity: '30 minutes ago'
    }
  ];

  const invitations = [
    {
      id: 1,
      project: 'Social Media Campaign',
      inviter: 'Creative Studio Pro',
      role: 'Video Editor',
      message: 'We\'d love to have you join our team for this exciting campaign!',
      timestamp: '2 days ago'
    },
    {
      id: 2,
      project: 'Documentary Project',
      inviter: 'Independent Films',
      role: 'Motion Graphics Designer',
      message: 'Your portfolio looks amazing. Interested in collaborating?',
      timestamp: '1 week ago'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-400/20 text-green-400';
      case 'planning': return 'bg-yellow-400/20 text-yellow-400';
      case 'review': return 'bg-blue-400/20 text-blue-400';
      case 'completed': return 'bg-gray-400/20 text-gray-400';
      default: return 'bg-gray-400/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Collaborate</h1>
          <p className="text-dark-text-secondary mt-1">Work together on amazing video projects</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-dark-border">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'projects', name: 'My Projects', icon: Video },
            { id: 'invitations', name: 'Invitations', icon: UserPlus },
            { id: 'messages', name: 'Messages', icon: MessageCircle },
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
                {tab.id === 'invitations' && invitations.length > 0 && (
                  <span className="bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {invitations.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {collaborationProjects.map((project) => (
              <div key={project.id} className="card hover:shadow-glow transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-dark-text mb-1">{project.name}</h3>
                    <p className="text-sm text-dark-text-secondary mb-2">{project.description}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </span>
                  </div>
                  <Settings className="w-5 h-5 text-dark-text-secondary hover:text-dark-text cursor-pointer" />
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-dark-text-secondary">Progress</span>
                    <span className="text-dark-text">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-dark-border rounded-full h-2">
                    <div
                      className="bg-cyan-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Team Members */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-dark-text mb-2">Team Members</h4>
                  <div className="flex items-center space-x-2">
                    {project.members.map((member) => (
                      <div key={member.id} className="relative group">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-8 h-8 rounded-full border border-dark-border"
                        />
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-dark-surface border border-dark-border rounded text-xs text-dark-text opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {member.name} ({member.role})
                        </div>
                      </div>
                    ))}
                    <button className="w-8 h-8 rounded-full border-2 border-dashed border-dark-border flex items-center justify-center text-dark-text-secondary hover:text-dark-text hover:border-cyan-400 transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Project Info */}
                <div className="flex items-center justify-between text-sm text-dark-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>Due {project.deadline}</span>
                  </div>
                  <span>Updated {project.lastActivity}</span>
                </div>

                {/* Actions */}
                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 btn-primary text-sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </button>
                  <button className="flex-1 btn-secondary text-sm">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'invitations' && (
        <div className="space-y-4">
          {invitations.length > 0 ? (
            invitations.map((invitation) => (
              <div key={invitation.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-dark-text">{invitation.project}</h3>
                        <p className="text-sm text-dark-text-secondary">from {invitation.inviter}</p>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 bg-cyan-400/20 text-cyan-400 rounded-full text-sm font-medium mb-2">
                        {invitation.role}
                      </span>
                      <p className="text-dark-text-secondary">{invitation.message}</p>
                    </div>

                    <p className="text-sm text-dark-text-secondary">{invitation.timestamp}</p>
                  </div>
                </div>

                <div className="flex space-x-3 mt-4">
                  <button className="btn-primary flex-1">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Accept
                  </button>
                  <button className="btn-secondary flex-1">
                    Decline
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <UserPlus className="w-16 h-16 text-dark-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-dark-text mb-2">No invitations</h3>
              <p className="text-dark-text-secondary">You'll see collaboration invitations here when they arrive.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'messages' && (
        <div className="card">
          <div className="text-center py-12">
            <MessageCircle className="w-16 h-16 text-dark-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-dark-text mb-2">Messages</h3>
            <p className="text-dark-text-secondary mb-6">Communicate with your collaborators in real-time.</p>
            <button className="btn-primary">
              <Plus className="w-5 h-5 mr-2" />
              Start Conversation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}