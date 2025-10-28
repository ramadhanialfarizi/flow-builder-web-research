'use client';

import React, { useState, useEffect } from 'react';
import { X, Save, Download, Upload } from 'lucide-react';

const NodeForm = ({ node, onSave, onClose, onExport, onImport }) => {
  const [formData, setFormData] = useState({
    label: '',
    type: 'default',
    data: {
      expected_type: 'META',
      expected_id: null,
      job_valid_type: 'META',
      job_valid_request: ''
    },
    invalid_data: {
      job_invalid_type: 'META',
      job_invalid_request: ''
    }
  });
  
  const [activeTab, setActiveTab] = useState('form');
  const [jsonError, setJsonError] = useState('');

  useEffect(() => {
    if (node) {
      setFormData({
        label: node.label || '',
        type: node.type || 'default',
        data: {
          expected_type: node.data?.expected_type || 'META',
          expected_id: node.data?.expected_id || null,
          job_valid_type: node.data?.job_valid_type || 'META',
          job_valid_request: node.data?.job_valid_request || ''
        },
        invalid_data: {
          job_invalid_type: node.invalid_data?.job_invalid_type || 'META',
          job_invalid_request: node.invalid_data?.job_invalid_request || ''
        }
      });
    }
  }, [node]);

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    if (node) {
      onSave(node.id, formData);
    }
  };

  const handleJsonEdit = (value) => {
    try {
      const parsedData = JSON.parse(value);
      setFormData(parsedData);
      setJsonError('');
    } catch (error) {
      setJsonError('Invalid JSON format');
    }
  };

  const handleFileImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const json = e.target.result;
          onImport(json);
        } catch (error) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  if (!node) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Edit Node</h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="text-sm opacity-90 mt-1">ID: {node.id}</div>
      </div>

      {/* Tabs */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveTab('form')}
          className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
            activeTab === 'form'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Form Editor
        </button>
        <button
          onClick={() => setActiveTab('json')}
          className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
            activeTab === 'json'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          JSON Editor
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4" style={{ height: 'calc(100% - 180px)' }}>
        {activeTab === 'form' ? (
          <div className="space-y-4">
            {/* Basic Info */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Label
              </label>
              <input
                type="text"
                value={formData.label}
                onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Node label"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="start">Start</option>
                <option value="user">User Response</option>
                <option value="bot">Bot Response</option>
                <option value="default">Default</option>
              </select>
            </div>

            {/* Valid Data */}
            <div className="border-t pt-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Valid Response Data</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Expected Type
                  </label>
                  <select
                    value={formData.data.expected_type}
                    onChange={(e) => handleInputChange('data', 'expected_type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="META">META</option>
                    <option value="TEXT">TEXT</option>
                    <option value="BUTTON">BUTTON</option>
                    <option value="LIST">LIST</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Job Valid Type
                  </label>
                  <select
                    value={formData.data.job_valid_type}
                    onChange={(e) => handleInputChange('data', 'job_valid_type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="META">META</option>
                    <option value="TEXT">TEXT</option>
                    <option value="BUTTON">BUTTON</option>
                    <option value="LIST">LIST</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Template Message
                  </label>
                  <textarea
                    value={formData.data.job_valid_request}
                    onChange={(e) => handleInputChange('data', 'job_valid_request', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="Enter your template message here..."
                  />
                </div>
              </div>
            </div>

            {/* Invalid Data */}
            <div className="border-t pt-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Invalid Response Data</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Job Invalid Type
                  </label>
                  <select
                    value={formData.invalid_data.job_invalid_type}
                    onChange={(e) => handleInputChange('invalid_data', 'job_invalid_type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="META">META</option>
                    <option value="TEXT">TEXT</option>
                    <option value="BUTTON">BUTTON</option>
                    <option value="LIST">LIST</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Invalid Message
                  </label>
                  <textarea
                    value={formData.invalid_data.job_invalid_request}
                    onChange={(e) => handleInputChange('invalid_data', 'job_invalid_request', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Message for invalid response..."
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            {jsonError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                {jsonError}
              </div>
            )}
            <div className="text-sm text-gray-600 mb-2">
              Edit the JSON below to modify node data:
            </div>
            <textarea
              value={JSON.stringify(formData, null, 2)}
              onChange={(e) => handleJsonEdit(e.target.value)}
              className="w-full h-96 p-3 font-mono text-xs bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter JSON here..."
            />
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="absolute bottom-0 left-0 right-0 bg-gray-50 border-t p-4">
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
          
          <div className="flex gap-1">
            <button
              onClick={onExport}
              className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              title="Export JSON"
            >
              <Download className="w-4 h-4" />
            </button>
            
            <label className="p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors cursor-pointer" title="Import JSON">
              <Upload className="w-4 h-4" />
              <input
                type="file"
                accept=".json"
                onChange={handleFileImport}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeForm;