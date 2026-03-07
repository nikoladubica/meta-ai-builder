import React, { useState, useEffect } from 'react';
import { aiService } from '../services/api';
import { useUser } from '@stackframe/react';

const ModelSetup = () => {
  const user = useUser();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    provider: 'openai',
    model: 'gpt-4o',
    api_key: ''
  });
  const [hasExistingKey, setHasExistingKey] = useState(false);

  useEffect(() => {
    if (user?.id) {
      aiService.getSettings()
        .then(res => {
          if (res.data.provider) {
            setSettings(prev => ({ ...prev, provider: res.data.provider, model: res.data.model }));
            setHasExistingKey(res.data.has_api_key);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user?.id]);

  const providers = {
    openai: ['gpt-4o', 'gpt-4.5', 'gpt-4-turbo'],
    anthropic: ['claude-3-5-sonnet-20240620', 'claude-3-opus-20240229'],
    google: ['gemini-1.5-pro']
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await aiService.saveSettings(settings);
      alert('Settings saved successfully!');
      setHasExistingKey(true);
      setSettings({ ...settings, api_key: '' }); // Clear key field after save
    } catch (err) {
      alert('Error saving settings: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <div className="card glass animate-fade">Please sign in to configure AI settings.</div>;
  if (loading) return (
    <div className="card glass animate-fade" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '4rem 2rem',
      textAlign: 'center',
      gap: '1.5rem'
    }}>
      <div style={{ 
        width: '60px', 
        height: '60px', 
        border: '4px solid var(--border)', 
        borderTop: '4px solid var(--primary)', 
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}></div>
      <div>
        <h2 style={{ marginBottom: '0.5rem' }}>Engineered to Order...</h2>
        <p style={{ maxWidth: '400px', margin: '0 auto', color: 'var(--text-muted)' }}>
          Please wait, loading is slower since our free hosting needs some time to get started.
        </p>
      </div>
    </div>
  );

  return (
    <div className="animate-fade">
      <h1>Model Configuration</h1>
      <p>Set your preferred AI model and provide your API key. Keys are encrypted before storage.</p>
      
      <form onSubmit={handleSave} className="card glass">
        <div className="grid grid-2">
          <div>
            <label className="label">AI Provider</label>
            <select 
              value={settings.provider} 
              onChange={(e) => setSettings({ ...settings, provider: e.target.value, model: providers[e.target.value][0] })}
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
              <option value="google">Google Gemini</option>
            </select>
          </div>
          <div>
            <label className="label">Model</label>
            <select 
              value={settings.model} 
              onChange={(e) => setSettings({ ...settings, model: e.target.value })}
            >
              {providers[settings.provider].map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <label className="label">API KEY {hasExistingKey && <span style={{ color: 'var(--success)' }}>(Stored)</span>}</label>
          <input 
            type="password" 
            placeholder={hasExistingKey ? "Enter new key to overwrite existing one" : "Enter your API key"}
            value={settings.api_key}
            onChange={(e) => setSettings({ ...settings, api_key: e.target.value })}
            required={!hasExistingKey}
          />
        </div>

        <button type="submit" className="primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save Configuration'}
        </button>
      </form>
    </div>
  );
};

export default ModelSetup;
