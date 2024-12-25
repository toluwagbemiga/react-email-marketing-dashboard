import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Template } from '../types';
import { FileText, Plus, Eye, Edit, Trash2, Copy, Globe, Lock } from 'lucide-react';

const Templates: React.FC = () => {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPublic, setShowPublic] = useState(false);

  useEffect(() => {
    fetchTemplates();
  }, [showPublic]);

  const fetchTemplates = async () => {
    try {
      const response = await apiService.getTemplates(showPublic);
      if (response.success) {
        setTemplates(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch templates:', error);
      // Mock data for demo
      setTemplates([
        {
          id: 1,
          userId: 1,
          name: 'Welcome Email',
          content: '<h1>Welcome to our platform!</h1><p>Thank you for joining us...</p>',
          thumbnail: '',
          isPublic: false,
          createdAt: '2024-12-15T10:00:00Z',
          updatedAt: '2024-12-15T10:00:00Z',
        },
        {
          id: 2,
          userId: 1,
          name: 'Product Launch',
          content: '<h1>Exciting New Product!</h1><p>We are thrilled to announce...</p>',
          thumbnail: '',
          isPublic: true,
          createdAt: '2024-12-16T14:30:00Z',
          updatedAt: '2024-12-16T14:30:00Z',
        },
        {
          id: 3,
          userId: 1,
          name: 'Newsletter Template',
          content: '<h1>Monthly Newsletter</h1><p>Here are this month\'s highlights...</p>',
          thumbnail: '',
          isPublic: false,
          createdAt: '2024-12-18T09:15:00Z',
          updatedAt: '2024-12-18T09:15:00Z',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getVisibilityIcon = (isPublic: boolean) => {
    return isPublic ? (
      <Globe className="h-4 w-4 text-green-500" title="Public template" />
    ) : (
      <Lock className="h-4 w-4 text-gray-500" title="Private template" />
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
        <h1 className="text-2xl font-bold text-gray-900">Templates</h1>
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              checked={showPublic}
              onChange={(e) => setShowPublic(e.target.checked)}
            />
            <span className="ml-2 text-sm text-gray-700">Include public templates</span>
          </label>
          <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            <Plus className="h-4 w-4 mr-2" />
            New Template
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FileText className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Templates
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {templates.length}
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
                <Globe className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Public Templates
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {templates.filter(t => t.isPublic).length}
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
                <Lock className="h-8 w-8 text-gray-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Private Templates
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {templates.filter(t => !t.isPublic).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div key={template.id} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <FileText className="h-6 w-6 text-blue-500" />
                  {getVisibilityIcon(template.isPublic)}
                </div>
                <div className="flex items-center space-x-1">
                  <button className="text-gray-400 hover:text-gray-500 p-1">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="text-gray-400 hover:text-gray-500 p-1">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="text-gray-400 hover:text-gray-500 p-1">
                    <Copy className="h-4 w-4" />
                  </button>
                  <button className="text-red-400 hover:text-red-500 p-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {template.name}
              </h3>
              
              <div className="bg-gray-50 rounded-md p-3 mb-4 h-24 overflow-hidden">
                <div 
                  className="text-xs text-gray-600 line-clamp-4"
                  dangerouslySetInnerHTML={{ 
                    __html: template.content.replace(/<[^>]*>/g, '').substring(0, 100) + '...' 
                  }}
                />
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>
                  {template.isPublic ? 'Public' : 'Private'}
                </span>
                <span>
                  {new Date(template.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {templates.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No templates</h3>
          <p className="mt-1 text-sm text-gray-500">
            {showPublic 
              ? 'No templates found. Try creating a new template or unchecking "Include public templates".'
              : 'Get started by creating your first email template.'}
          </p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <Plus className="h-4 w-4 mr-2" />
              New Template
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;