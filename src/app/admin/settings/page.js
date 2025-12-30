'use client';

import { useState } from 'react';
import { Save, Key, Globe, Mail } from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'FinTech Pro',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || '',
    gaId: process.env.NEXT_PUBLIC_GA_ID || '',
    adsenseId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '',
  });

  const handleSave = () => {
    alert('Settings are configured via environment variables. Update your .env file and restart the server.');
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Configure your site settings</p>
      </div>

      {/* General Settings */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Globe className="w-6 h-6 text-primary-600" />
          <h2 className="text-xl font-bold">General Settings</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Site Name
            </label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="FinTech Pro"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Site URL
            </label>
            <input
              type="text"
              value={settings.siteUrl}
              onChange={(e) => setSettings({ ...settings, siteUrl: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="https://yourwebsite.com"
            />
          </div>
        </div>
      </div>

      {/* Analytics Settings */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Key className="w-6 h-6 text-primary-600" />
          <h2 className="text-xl font-bold">Analytics & Ads</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Google Analytics ID
            </label>
            <input
              type="text"
              value={settings.gaId}
              onChange={(e) => setSettings({ ...settings, gaId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="G-XXXXXXXXXX"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Google AdSense Client ID
            </label>
            <input
              type="text"
              value={settings.adsenseId}
              onChange={(e) => setSettings({ ...settings, adsenseId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="ca-pub-xxxxxxxxxxxxxxxxx"
            />
          </div>
        </div>
      </div>

      {/* Configuration Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          Environment Configuration
        </h3>
        <p className="text-blue-800 mb-4">
          Settings are configured via environment variables. To update these values:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-blue-800">
          <li>Edit the <code className="bg-blue-100 px-2 py-1 rounded">.env</code> file in your project root</li>
          <li>Update the relevant variables</li>
          <li>Restart the development server</li>
        </ol>
        <div className="mt-4 p-4 bg-blue-100 rounded font-mono text-sm">
          <p>NEXT_PUBLIC_SITE_NAME={settings.siteName}</p>
          <p>NEXT_PUBLIC_SITE_URL={settings.siteUrl}</p>
          <p>NEXT_PUBLIC_GA_ID={settings.gaId}</p>
          <p>NEXT_PUBLIC_ADSENSE_CLIENT_ID={settings.adsenseId}</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="https://analytics.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700"
          >
            <span>→</span>
            <span>Google Analytics Dashboard</span>
          </a>
          <a
            href="https://www.google.com/adsense"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700"
          >
            <span>→</span>
            <span>Google AdSense Dashboard</span>
          </a>
          <a
            href="https://search.google.com/search-console"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700"
          >
            <span>→</span>
            <span>Google Search Console</span>
          </a>
          <a
            href={`${settings.siteUrl}/sitemap.xml`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700"
          >
            <span>→</span>
            <span>View Sitemap</span>
          </a>
        </div>
      </div>
    </div>
  );
}

