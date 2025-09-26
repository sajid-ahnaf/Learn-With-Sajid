import React, { useState } from 'react';
import { Plus, Settings, DollarSign, Eye, EyeOff, Edit, Trash2, AlertCircle, CheckCircle } from 'lucide-react';
import { useAdSense, AdUnit } from '../../hooks/useAdSense';
import { LoadingSpinner } from '../UI/LoadingSpinner';

export const AdSenseManager: React.FC = () => {
  const {
    settings,
    adUnits,
    loading,
    error,
    saveSettings,
    createAdUnit,
    updateAdUnit,
    deleteAdUnit
  } = useAdSense();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingUnit, setEditingUnit] = useState<AdUnit | null>(null);
  const [saving, setSaving] = useState(false);

  const [newUnit, setNewUnit] = useState<Omit<AdUnit, 'id' | 'created_at' | 'updated_at'>>({
    name: '',
    ad_client: '',
    ad_slot: '',
    ad_format: 'auto',
    position: 'content',
    is_active: true
  });

  const handleSaveSettings = async (updates: any) => {
    setSaving(true);
    await saveSettings(updates);
    setSaving(false);
  };

  const handleCreateAdUnit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { error } = await createAdUnit(newUnit);
    if (!error) {
      setShowAddForm(false);
      setNewUnit({
        name: '',
        ad_client: '',
        ad_slot: '',
        ad_format: 'auto',
        position: 'content',
        is_active: true
      });
    }
    setSaving(false);
  };

  const handleUpdateAdUnit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUnit?.id) return;
    
    setSaving(true);
    const { error } = await updateAdUnit(editingUnit.id, editingUnit);
    if (!error) {
      setEditingUnit(null);
    }
    setSaving(false);
  };

  const handleDeleteAdUnit = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete the ad unit "${name}"?`)) return;
    
    setSaving(true);
    await deleteAdUnit(id);
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center space-x-3">
            <DollarSign className="h-8 w-8 text-green-600" />
            <span>Google AdSense</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your Google AdSense ads and settings</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-green-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base"
        >
          <Plus className="h-4 w-4" />
          <span>Add Ad Unit</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
        </div>
      )}

      {/* AdSense Setup Guide */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center space-x-2">
          <Settings className="h-6 w-6" />
          <span>Google AdSense Setup Guide</span>
        </h2>
        
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-800 mb-2">📋 Step 1: Create AdSense Account</h3>
              <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                <li>Go to <a href="https://www.google.com/adsense/" target="_blank" rel="noopener noreferrer" className="underline font-medium">Google AdSense</a></li>
                <li>Click "Get started" and sign in with Google</li>
                <li>Add your website URL and select your country</li>
                <li>Choose how you want to be paid</li>
                <li>Wait for approval (can take 1-14 days)</li>
              </ol>
            </div>
            
            <div>
              <h3 className="font-semibold text-green-800 mb-2">🎯 Step 2: Get Your Publisher ID</h3>
              <ol className="text-sm text-green-700 space-y-1 list-decimal list-inside">
                <li>Log into your AdSense account</li>
                <li>Go to "Account" → "Account information"</li>
                <li>Copy your Publisher ID (starts with "pub-")</li>
                <li>Paste it in the settings below</li>
                <li>Enable ads and start earning!</li>
              </ol>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-800 mb-2">💡 Pro Tips:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• <strong>Auto Ads:</strong> Let Google automatically place ads for maximum revenue</li>
              <li>• <strong>Manual Ads:</strong> Create specific ad units for precise control</li>
              <li>• <strong>Best Positions:</strong> Header, sidebar, and within content perform well</li>
              <li>• <strong>Mobile First:</strong> Most traffic comes from mobile devices</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Global Settings */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <Settings className="h-6 w-6 text-blue-600" />
          <span>Global AdSense Settings</span>
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Publisher ID (starts with "pub-")
            </label>
            <input
              type="text"
              value={settings.publisher_id || ''}
              onChange={(e) => handleSaveSettings({ publisher_id: e.target.value })}
              placeholder="pub-1234567890123456"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
              Find this in your AdSense account under Account → Account information
            </p>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">Enable AdSense</h3>
              <p className="text-sm text-gray-600">Show ads on your blog</p>
            </div>
            <button
              onClick={() => handleSaveSettings({ is_enabled: !settings.is_enabled })}
              disabled={saving}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.is_enabled ? 'bg-green-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.is_enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">Auto Ads</h3>
              <p className="text-sm text-gray-600">Let Google automatically place ads</p>
            </div>
            <button
              onClick={() => handleSaveSettings({ auto_ads_enabled: !settings.auto_ads_enabled })}
              disabled={saving}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.auto_ads_enabled ? 'bg-green-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.auto_ads_enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Ad Units List */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Ad Units</h2>
          <p className="text-sm text-gray-600">Manage your individual ad placements</p>
        </div>

        <div className="divide-y divide-gray-200">
          {adUnits.length > 0 ? (
            adUnits.map((unit) => (
              <div key={unit.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium text-gray-900">{unit.name}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        unit.is_active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {unit.is_active ? 'Active' : 'Inactive'}
                      </span>
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                        {unit.position}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><strong>Client:</strong> {unit.ad_client}</p>
                      <p><strong>Slot:</strong> {unit.ad_slot}</p>
                      <p><strong>Format:</strong> {unit.ad_format}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateAdUnit(unit.id!, { is_active: !unit.is_active })}
                      className={`p-2 rounded-lg transition-colors ${
                        unit.is_active
                          ? 'text-green-600 hover:bg-green-50'
                          : 'text-gray-400 hover:bg-gray-100'
                      }`}
                      title={unit.is_active ? 'Deactivate' : 'Activate'}
                    >
                      {unit.is_active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => setEditingUnit(unit)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteAdUnit(unit.id!, unit.name)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <DollarSign className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No ad units yet</h3>
              <p className="text-gray-600 mb-6">Create your first ad unit to start earning revenue.</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Add Ad Unit</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Ad Unit Modal */}
      {(showAddForm || editingUnit) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingUnit ? 'Edit Ad Unit' : 'Add New Ad Unit'}
            </h3>

            <form onSubmit={editingUnit ? handleUpdateAdUnit : handleCreateAdUnit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ad Unit Name
                </label>
                <input
                  type="text"
                  value={editingUnit ? editingUnit.name : newUnit.name}
                  onChange={(e) => editingUnit 
                    ? setEditingUnit({...editingUnit, name: e.target.value})
                    : setNewUnit({...newUnit, name: e.target.value})
                  }
                  placeholder="e.g., Header Banner"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ad Client (ca-pub-...)
                </label>
                <input
                  type="text"
                  value={editingUnit ? editingUnit.ad_client : newUnit.ad_client}
                  onChange={(e) => editingUnit 
                    ? setEditingUnit({...editingUnit, ad_client: e.target.value})
                    : setNewUnit({...newUnit, ad_client: e.target.value})
                  }
                  placeholder="ca-pub-1234567890123456"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ad Slot ID
                </label>
                <input
                  type="text"
                  value={editingUnit ? editingUnit.ad_slot : newUnit.ad_slot}
                  onChange={(e) => editingUnit 
                    ? setEditingUnit({...editingUnit, ad_slot: e.target.value})
                    : setNewUnit({...newUnit, ad_slot: e.target.value})
                  }
                  placeholder="1234567890"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Position
                </label>
                <select
                  value={editingUnit ? editingUnit.position : newUnit.position}
                  onChange={(e) => editingUnit 
                    ? setEditingUnit({...editingUnit, position: e.target.value})
                    : setNewUnit({...newUnit, position: e.target.value})
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="header">Header</option>
                  <option value="sidebar">Sidebar</option>
                  <option value="content">Within Content</option>
                  <option value="footer">Footer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ad Format
                </label>
                <select
                  value={editingUnit ? editingUnit.ad_format : newUnit.ad_format}
                  onChange={(e) => editingUnit 
                    ? setEditingUnit({...editingUnit, ad_format: e.target.value})
                    : setNewUnit({...newUnit, ad_format: e.target.value})
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="auto">Auto</option>
                  <option value="rectangle">Rectangle</option>
                  <option value="banner">Banner</option>
                  <option value="leaderboard">Leaderboard</option>
                  <option value="skyscraper">Skyscraper</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingUnit(null);
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  {saving ? <LoadingSpinner size="sm" /> : <CheckCircle className="h-4 w-4" />}
                  <span>{editingUnit ? 'Update' : 'Create'} Ad Unit</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};