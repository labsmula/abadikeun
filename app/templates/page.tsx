"use client";

import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Image as ImageIcon } from "lucide-react";
import { useRouter } from "next/navigation";

type Template = {
  id: string;
  name: string;
  source: string;
  templateImageUrl?: string;
  slots: any[];
  photoCount?: number;
};

export default function TemplatesPage() {
  const router = useRouter();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    loadTemplates();
  }, []);

  async function loadTemplates() {
    try {
      const res = await fetch('/api/templates', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load');
      const data = await res.json();
      setTemplates(data?.templates || []);
    } catch (err) {
      console.error('Load templates error:', err);
    } finally {
      setLoading(false);
    }
  }

  async function deleteTemplate(id: string) {
    if (!confirm('Delete this template?')) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/templates?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      await loadTemplates();
    } catch (err) {
      alert('Failed to delete template');
    } finally {
      setDeleting(null);
    }
  }

  function editTemplate(tpl: Template) {
    router.push(`/template-builder?edit=${tpl.id}`);
  }


  function createNew() {
    router.push('/template-builder?mode=create');
  }

  function createFromImage() {
    router.push('/template-builder?mode=upload');
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#ffeef7] to-[#e8d5ff] p-4">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <header className="neo-panel mb-4">
          <div className="mb-3 flex items-center justify-between">
            <h1 className="text-2xl font-black uppercase tracking-tight" style={{ color: "#2f1f46" }}>
              Template Gallery
            </h1>
            <button onClick={() => router.push('/')} className="neo-chip" style={{ cursor: 'pointer' }}>
              ← Back
            </button>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#6d55ad" }}>
            Manage your photo booth templates
          </p>
        </header>

        {/* Create Buttons */}
        <div className="neo-panel mb-4 grid gap-3">
          <button onClick={createFromImage} className="neo-btn neo-btn--pink flex items-center justify-center gap-2">
            <ImageIcon size={20} />
            Create from Image
          </button>
          <button onClick={createNew} className="neo-btn neo-btn--cyan flex items-center justify-center gap-2">
            <Plus size={20} />
            Create from Scratch
          </button>
        </div>


        {/* Templates Grid */}
        {loading ? (
          <div className="neo-panel text-center" style={{ color: "#6d55ad" }}>
            Loading templates...
          </div>
        ) : (
          <div className="grid gap-3">
            {templates.map((tpl) => (
              <div key={tpl.id} className="neo-panel">
                <div className="flex items-start gap-3">
                  {/* Preview */}
                  <div 
                    className="flex-shrink-0 rounded-lg border-2 border-[#8f73c7] bg-[#f5dbe6] overflow-hidden"
                    style={{ width: 80, height: 100 }}
                  >
                    {tpl.templateImageUrl ? (
                      <img 
                        src={tpl.templateImageUrl} 
                        alt={tpl.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-2xl">
                        🎨
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-black text-base mb-1" style={{ color: "#2f1f46" }}>
                      {tpl.name}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="neo-chip text-[9px]">
                        {tpl.source === 'built-in' ? 'BUILT-IN' : 'CUSTOM'}
                      </span>
                      <span className="neo-chip text-[9px]">
                        {tpl.slots?.length || 0} SLOTS
                      </span>
                    </div>
                  </div>


                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => editTemplate(tpl)}
                      className="neo-btn neo-btn--white flex items-center gap-1 text-xs px-3 py-2 min-h-0"
                    >
                      <Edit size={14} />
                      Edit
                    </button>
                    {tpl.source !== 'built-in' && (
                      <button 
                        onClick={() => deleteTemplate(tpl.id)}
                        disabled={deleting === tpl.id}
                        className="neo-btn neo-btn--pink flex items-center gap-1 text-xs px-3 py-2 min-h-0"
                      >
                        <Trash2 size={14} />
                        {deleting === tpl.id ? '...' : 'Del'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        html { -webkit-text-size-adjust: 100%; }
        body { margin: 0; overscroll-behavior: none; font-family: 'Nunito', sans-serif; }
        .neo-panel { border: 3px solid #4f3b74; border-radius: 18px; background: #fff6fc; padding: 12px; box-shadow: 5px 5px 0 #8f73c7; }
        .neo-chip { border: 2px solid #8f73c7; border-radius: 999px; background: #ffffff; color: #4f3b74; padding: 6px 10px; font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: .06em; }
        .neo-btn { border: 2px solid #5d428f; border-radius: 16px; min-height: 48px; padding: 10px 12px; font-size: 13px; line-height: 1.1; font-weight: 900; text-transform: uppercase; box-shadow: 4px 4px 0 #8f73c7; transition: transform .08s ease, box-shadow .08s ease; background: #fff; color: #3e2a64; cursor: pointer; }
        .neo-btn:active { transform: translate(2px,2px); box-shadow: 2px 2px 0 #8f73c7; }
        .neo-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .neo-btn--pink { background: #ff78b8; color: #2f1f46; }
        .neo-btn--cyan { background: #79efe3; color: #2f1f46; }
        .neo-btn--white { background: #fff; color: #3e2a64; }
      `}</style>
    </main>
  );
}
