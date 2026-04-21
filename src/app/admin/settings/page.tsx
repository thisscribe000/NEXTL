'use client'

import { useState } from 'react'

interface Setting {
  key: string
  value: string
}

const defaultSettings: Setting[] = [
  { key: 'storeName', value: 'Fashion Accessories Store' },
  { key: 'storeEmail', value: '' },
  { key: 'storePhone', value: '' },
  { key: 'storeAddress', value: '' },
]

export default function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>(defaultSettings)
  const [saved, setSaved] = useState(false)

  const handleChange = (key: string, value: string) => {
    setSettings(prev => prev.map(s => s.key === key ? { ...s, value } : s))
  }

  const handleSave = async () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <h1 className="text-2xl font-serif mb-8">Settings</h1>

      <div className="max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Store Name</label>
          <input
            value={settings.find(s => s.key === 'storeName')?.value}
            onChange={(e) => handleChange('storeName', e.target.value)}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            value={settings.find(s => s.key === 'storeEmail')?.value}
            onChange={(e) => handleChange('storeEmail', e.target.value)}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Phone</label>
          <input
            value={settings.find(s => s.key === 'storePhone')?.value}
            onChange={(e) => handleChange('storePhone', e.target.value)}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Address</label>
          <textarea
            value={settings.find(s => s.key === 'storeAddress')?.value}
            onChange={(e) => handleChange('storeAddress', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2 bg-amber-700 text-white rounded hover:bg-amber-800"
        >
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>
    </div>
  )
}