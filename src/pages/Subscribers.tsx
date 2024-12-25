import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Subscriber } from '../types';
import { Users, Plus, Search, Filter, UserX, Edit, Trash2 } from 'lucide-react';

const Subscribers: React.FC = () => {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async () => {
    try {
      const response = await apiService.getSubscribers();
      if (response.success) {
        setSubscribers(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch subscribers:', error);
      // Mock data for demo
      setSubscribers([
        {
          id: 1,
          userId: 1,
          email: 'john.doe@example.com',
          firstName: 'John',
          lastName: 'Doe',
          status: 'active',
          subscribedAt: '2024-12-15T10:00:00Z',
          tags: ['newsletter', 'customer'],
          createdAt: '2024-12-15T10:00:00Z',
          updatedAt: '2024-12-15T10:00:00Z',
        },
        {
          id: 2,
          userId: 1,
          email: 'jane.smith@example.com',
          firstName: 'Jane',
          lastName: 'Smith',
          status: 'active',
          subscribedAt: '2024-12-16T14:30:00Z',
          tags: ['newsletter'],
          createdAt: '2024-12-16T14:30:00Z',
          updatedAt: '2024-12-16T14:30:00Z',
        },
        {
          id: 3,
          userId: 1,
          email: 'bob.wilson@example.com',
          firstName: 'Bob',
          lastName: 'Wilson',
          status: 'unsubscribed',
          subscribedAt: '2024-12-10T09:15:00Z',
          unsubscribedAt: '2024-12-20T16:45:00Z',
          tags: ['customer'],
          createdAt: '2024-12-10T09:15:00Z',
          updatedAt: '2024-12-20T16:45:00Z',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: Subscriber['status']) => {
    const statusConfig = {
      active: { color: 'bg-green-100 text-green-800', label: 'Active' },
      unsubscribed: { color: 'bg-red-100 text-red-800', label: 'Unsubscribed' },
      bounced: { color: 'bg-yellow-100 text-yellow-800', label: 'Bounced' },
    };

    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const filteredSubscribers = subscribers.filter(subscriber => {
    const matchesSearch = 
      subscriber.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subscriber.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subscriber.lastName?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || subscriber.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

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
        <h1 className="text-2xl font-bold text-gray-900">Subscribers</h1>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          <Plus className="h-4 w-4 mr-2" />
          Add Subscriber
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 sm:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search subscribers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="unsubscribed">Unsubscribed</option>
              <option value="bounced">Bounced</option>
            </select>
          </div>
        </div>
      </div>

      {/* Subscribers List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredSubscribers.map((subscriber) => (
            <li key={subscriber.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                        <Users className="h-5 w-5 text-gray-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-blue-600 truncate">
                          {subscriber.firstName && subscriber.lastName
                            ? `${subscriber.firstName} ${subscriber.lastName}`
                            : subscriber.email}
                        </p>
                        <div className="ml-2">
                          {getStatusBadge(subscriber.status)}
                        </div>
                      </div>
                      <p className="text-sm text-gray-500">{subscriber.email}</p>
                      {subscriber.tags && subscriber.tags.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {subscriber.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-gray-500">
                      <Edit className="h-5 w-5" />
                    </button>
                    {subscriber.status === 'active' && (
                      <button className="text-orange-400 hover:text-orange-500">
                        <UserX className="h-5 w-5" />
                      </button>
                    )}
                    <button className="text-red-400 hover:text-red-500">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                  <div className="sm:flex">
                    <p className="flex items-center text-sm text-gray-500">
                      Subscribed: {new Date(subscriber.subscribedAt).toLocaleDateString()}
                    </p>
                    {subscriber.unsubscribedAt && (
                      <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                        Unsubscribed: {new Date(subscriber.unsubscribedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {filteredSubscribers.length === 0 && (
        <div className="text-center py-12">
          <Users className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            {searchTerm || statusFilter !== 'all' ? 'No subscribers found' : 'No subscribers'}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || statusFilter !== 'all'
              ? 'Try adjusting your search or filter criteria.'
              : 'Get started by adding your first subscriber.'}
          </p>
          {!searchTerm && statusFilter === 'all' && (
            <div className="mt-6">
              <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Plus className="h-4 w-4 mr-2" />
                Add Subscriber
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Subscribers;