import React, { useEffect, useState } from 'react';
import { aiService, exportService } from '../services/api';
import { useUser } from '@stackframe/react';
import { Download, Loader2, Sparkles, FileText, Layout, Type } from 'lucide-react';

const Home = () => {
  const user = useUser();
  const [description, setDescription] = useState('');
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (user?.id) {
      console.log("Logged in user:", user.id);
    }
  }, [user?.id]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!description) return;
    setGenerating(true);
    setResult(null);
    try {
      const res = await aiService.generate(description);
      setResult(res.data);
    } catch (err) {
      alert('Generation failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setGenerating(false);
    }
  };

  const handleExport = async (format) => {
    try {
      const response = await exportService.export(format);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `seo_export.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Export failed');
    }
  };

  if (!user) return (
    <div style={{ textAlign: 'center', marginTop: '5rem' }}>
      <h1>AI Meta Generator</h1>
      <p>Generate premium SEO metadata and content using the latest AI models.</p>
      <button className="primary" onClick={() => window.location.href = '/handler/login'}>Get Started for Free</button>
    </div>
  );

  return (
    <div className="animate-fade">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1>SEO Meta Generator</h1>
        <p>Describe your page to generate optimized titles, descriptions, and content.</p>
      </div>

      <div className="grid grid-2">
        {/* Input Form */}
        <section>
          <form onSubmit={handleGenerate} className="card glass">
            <label className="label">Page Description</label>
            <textarea
              rows="8"
              placeholder="E.g., A luxury watch brand specializing in handcrafted mechanical timepieces with Italian leather straps..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
            <button type="submit" className="primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} disabled={generating}>
              {generating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
              {generating ? 'Engine Humming...' : 'Generate SEO Magic'}
            </button>
          </form>

          {result && (
            <div className="card glass animate-fade" style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
              <button className="secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => handleExport('csv')}>
                <Download size={16} /> CSV
              </button>
              <button className="secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => handleExport('xlsx')}>
                <Download size={16} /> XLSX
              </button>
            </div>
          )}
        </section>

        {/* Results View */}
        <section>
          {!result && !generating && (
            <div className="card glass" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', background: 'transparent' }}>
              <Sparkles size={48} color="var(--border)" />
              <p style={{ marginTop: '1rem' }}>Your generated content will appear here.</p>
            </div>
          )}

          {generating && (
            <div className="card glass" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <Loader2 className="animate-spin" size={48} color="var(--primary)" />
              <p style={{ marginTop: '1rem' }}>AI is analyzing and writing...</p>
            </div>
          )}

          {result && (
            <div className="animate-fade">
              <div className="result-box glass">
                <div className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Type size={14} /> Meta Title
                </div>
                <div className="content">{result.meta_title}</div>
              </div>

              <div className="result-box glass">
                <div className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <FileText size={14} /> Meta Description
                </div>
                <div className="content">{result.meta_description}</div>
              </div>

              <div className="result-box glass">
                <div className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Layout size={14} /> H1 Title
                </div>
                <div className="content">{result.h1}</div>
              </div>

              <div className="result-box glass">
                <div className="label">Body Markdown</div>
                <div className="content" style={{ fontSize: '0.9rem', whiteSpace: 'pre-wrap', maxHeight: '300px', overflowY: 'auto' }}>
                  {result.body_md}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
