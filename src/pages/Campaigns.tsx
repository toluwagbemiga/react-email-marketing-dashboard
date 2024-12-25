import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Campaign } from '../types';
import { Mail, Plus, Eye, Edit, Trash2, Send } from 'lucide-react';

const Campaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const response = await apiService.getCampaigns();
      if (response.success) {
        setCampaigns(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch campaigns:', error);
      // Mock data for demo
      setCampaigns([
        {
          id: 1,
          userId: 1,
          name: 'Welcome Series',
          subject: 'Welcome to our newsletter!',
          content: '<h1>Welcome!</h1><p>Thank you for subscribing...</p>',
          status: 'sent',
          sentAt: '2024-12-20T10:00:00Z',
          recipientCount: 250,
          openRate: 25.5,
          clickRate: 5.2,
          createdAt: '2024-12-20T09:00:00Z',
          updatedAt: '2024-12-20T10:00:00Z',
        },
        {
          id: 2,
          userId: 1,
          name: 'Product Launch',
          subject: 'Exciting new product announcement!',
          content: '<h1>New Product!</h1><p>We are excited to announce...</p>',
          status: 'draft',
          recipientCount: 0,
          openRate: 0,
          clickRate: 0,
          createdAt: '2024-12-21T14:00:00Z',
          updatedAt: '2024-12-21T14:00:00Z',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: Campaign['status']) => {
    const statusConfig = {
      draft: { color: 'bg-gray-100 text-gray-800', label: 'Draft' },
      scheduled: { color: 'bg-yellow-100 text-yellow-800', label: 'Scheduled' },
      sent: { color: 'bg-green-100 text-green-800', label: 'Sent' },
      paused: { color: 'bg-red-100 text-red-800', label: 'Paused' },
    };

    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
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
        <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          <Plus className="h-4 w-4 mr-2" />
          New Campaign
        </button>
      </div>

      {/* Campaigns List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {campaigns.map((campaign) => (
            <li key={campaign.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Mail className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-blue-600 truncate">
                          {campaign.name}
                        </p>
                        <div className="ml-2">
                          {getStatusBadge(campaign.status)}
                        </div>
                      </div>
                      <p className="text-sm text-gray-500">{campaign.subject}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-gray-500">
                      <Eye className="h-5 w-5" />
                    </button>
                    <button className="text-gray-400 hover:text-gray-500">
                      <Edit className="h-5 w-5" />
                    </button>
                    {campaign.status === 'draft' && (
                      <button className="text-blue-400 hover:text-blue-500">
                        <Send className="h-5 w-5" />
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
                      Recipients: {campaign.recipientCount.toLocaleString()}
                    </p>
                    {campaign.status === 'sent' && (
                      <>
                        <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                          Open Rate: {campaign.openRate}%
                        </p>
                        <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                          Click Rate: {campaign.clickRate}%
                        </p>
                      </>
                    )}
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                    <p>
                      {campaign.status === 'sent' && campaign.sentAt
                        ? `Sent ${new Date(campaign.sentAt).toLocaleDateString()}`
                        : `Created ${new Date(campaign.createdAt).toLocaleDateString()}`}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {campaigns.length === 0 && (
        <div className="text-center py-12">
          <Mail className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No campaigns</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating a new campaign.</p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <Plus className="h-4 w-4 mr-2" />
              New Campaign
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campaigns;