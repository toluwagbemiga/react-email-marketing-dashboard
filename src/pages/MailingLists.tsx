import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { MailingList } from '../types';
import { List, Plus, Users, Edit, Trash2, Eye } from 'lucide-react';

const MailingLists: React.FC = () => {
  const [mailingLists, setMailingLists] = useState<MailingList[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMailingLists();
  }, []);

  const fetchMailingLists = async () => {
    try {
      const response = await apiService.getMailingLists();
      if (response.success) {
        setMailingLists(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch mailing lists:', error);
      // Mock data for demo
      setMailingLists([
        {
          id: 1,
          userId: 1,
          name: 'Newsletter Subscribers',
          description: 'Main newsletter subscription list for weekly updates',
          subscriberCount: 1250,
          createdAt: '2024-12-01T10:00:00Z',
          updatedAt: '2024-12-20T15:30:00Z',
        },
        {
          id: 2,
          userId: 1,
          name: 'Product Updates',
          description: 'Subscribers interested in product announcements and updates',
          subscriberCount: 850,
          createdAt: '2024-12-05T14:20:00Z',
          updatedAt: '2024-12-18T09:45:00Z',
        },
        {
          id: 3,
          userId: 1,
          name: 'VIP Customers',
          description: 'Premium customers and high-value subscribers',
          subscriberCount: 125,
          createdAt: '2024-12-10T11:15:00Z',
          updatedAt: '2024-12-19T16:20:00Z',
        },
      ]);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Mailing Lists</h1>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          <Plus className="h-4 w-4 mr-2" />
          New Mailing List
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <List className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Lists
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {mailingLists.length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Subscribers
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {mailingLists.reduce((sum, list) => sum + list.subscriberCount, 0).toLocaleString()}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-purple-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Average per List
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {mailingLists.length > 0 
                      ? Math.round(mailingLists.reduce((sum, list) => sum + list.subscriberCount, 0) / mailingLists.length)
                      : 0}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mailing Lists */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {mailingLists.map((list) => (
            <li key={list.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <List className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-blue-600 truncate">
                          {list.name}
                        </p>
                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {list.subscriberCount.toLocaleString()} subscribers
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        {list.description || 'No description provided'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-gray-500">
                      <Eye className="h-5 w-5" />
                    </button>
                    <button className="text-gray-400 hover:text-gray-500">
                      <Edit className="h-5 w-5" />
                    </button>
                    <button className="text-red-400 hover:text-red-500">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                  <div className="sm:flex">
                    <p className="flex items-center text-sm text-gray-500">
                      Created: {new Date(list.createdAt).toLocaleDateString()}
                    </p>
                    <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                      Last updated: {new Date(list.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {mailingLists.length === 0 && (
        <div className="text-center py-12">
          <List className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No mailing lists</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating your first mailing list.</p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <Plus className="h-4 w-4 mr-2" />
              New Mailing List
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MailingLists;