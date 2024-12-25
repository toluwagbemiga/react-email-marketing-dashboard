import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { 
  Mail, 
  Users, 
  List, 
  FileText, 
  TrendingUp, 
  Eye, 
  MousePointer,
  Plus
} from 'lucide-react';

interface DashboardStats {
  campaigns: {
    total: number;
    sent: number;
    draft: number;
    scheduled: number;
  };
  subscribers: {
    total: number;
    active: number;
    unsubscribed: number;
    bounced: number;
  };
  mailingLists: {
    total: number;
    totalSubscribers: number;
    averageSubscribers: number;
  };
  templates: {
    total: number;
    public: number;
    private: number;
  };
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Since we don't have a combined stats endpoint, we'll fetch individual stats
      // In a real app, you'd create a dashboard stats endpoint
      setStats({
        campaigns: {
          total: 12,
          sent: 8,
          draft: 3,
          scheduled: 1,
        },
        subscribers: {
          total: 1250,
          active: 1180,
          unsubscribed: 65,
          bounced: 5,
        },
        mailingLists: {
          total: 5,
          totalSubscribers: 1250,
          averageSubscribers: 250,
        },
        templates: {
          total: 15,
          public: 3,
          private: 12,
        },
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Campaigns',
      value: stats?.campaigns.total || 0,
      subtitle: `${stats?.campaigns.sent || 0} sent, ${stats?.campaigns.draft || 0} draft`,
      icon: Mail,
      color: 'bg-blue-500',
      link: '/campaigns',
    },
    {
      title: 'Subscribers',
      value: stats?.subscribers.total || 0,
      subtitle: `${stats?.subscribers.active || 0} active, ${stats?.subscribers.unsubscribed || 0} unsubscribed`,
      icon: Users,
      color: 'bg-green-500',
      link: '/subscribers',
    },
    {
      title: 'Mailing Lists',
      value: stats?.mailingLists.total || 0,
      subtitle: `Avg. ${stats?.mailingLists.averageSubscribers || 0} subscribers per list`,
      icon: List,
      color: 'bg-purple-500',
      link: '/mailing-lists',
    },
    {
      title: 'Templates',
      value: stats?.templates.total || 0,
      subtitle: `${stats?.templates.public || 0} public, ${stats?.templates.private || 0} private`,
      icon: FileText,
      color: 'bg-orange-500',
      link: '/templates',
    },
  ];

  const quickActions = [
    {
      title: 'Create Campaign',
      description: 'Start a new email campaign',
      icon: Mail,
      link: '/campaigns',
      color: 'bg-blue-500',
    },
    {
      title: 'Add Subscribers',
      description: 'Import or add new subscribers',
      icon: Users,
      link: '/subscribers',
      color: 'bg-green-500',
    },
    {
      title: 'New Template',
      description: 'Create a new email template',
      icon: FileText,
      link: '/templates',
      color: 'bg-purple-500',
    },
    {
      title: 'Mailing List',
      description: 'Create a new mailing list',
      icon: List,
      link: '/mailing-lists',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Backend:</span>
          <select className="text-sm border border-gray-300 rounded px-2 py-1">
            <option value="laravel">Laravel</option>
            <option value="nestjs">NestJS</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Link
              key={index}
              to={card.link}
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className={`${card.color} rounded-md p-3`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {card.title}
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {card.value.toLocaleString()}
                      </dd>
                      <dd className="text-sm text-gray-500">
                        {card.subtitle}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={index}
                  to={action.link}
                  className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                >
                  <div>
                    <span className={`${action.color} rounded-lg inline-flex p-3 ring-4 ring-white`}>
                      <Icon className="h-6 w-6 text-white" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      {action.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      {action.description}
                    </p>
                  </div>
                  <span
                    className="pointer-events-none absolute top-6 right-6 text-gray-300 group-hover:text-gray-400"
                    aria-hidden="true"
                  >
                    <Plus className="h-6 w-6" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 rounded-full p-2">
                <Mail className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">Campaign "Welcome Series" was sent to 250 subscribers</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 rounded-full p-2">
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">15 new subscribers added to "Newsletter" list</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-purple-100 rounded-full p-2">
                <FileText className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">New template "Product Launch" created</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;