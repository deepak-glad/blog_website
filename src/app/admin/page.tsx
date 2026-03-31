"use client";

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { authors, categories } from '@/data/blog';
import { LayoutDashboard, FileText, Send, Image as ImageIcon, Tag, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

// Dynamic import for ReactQuill to avoid SSR errors
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    image: '',
    category: 'Programming',
    author: authors[0],
    readTime: '5 min read'
  });

  const quillModules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      ['link', 'code-block'],
      ['clean']
    ],
  }), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({
          title: '',
          slug: '',
          excerpt: '',
          content: '',
          image: '',
          category: 'Programming',
          author: authors[0],
          readTime: '5 min read'
        });
      }
    } catch (error) {
      console.error('Failed to post blog:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTitleChange = (title: string) => {
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    setFormData({ ...formData, title, slug });
  };

  return (
    <>
      <Navbar />
      <main className="pt-32 bg-light dark:bg-dark min-h-screen">
        <section className="px-6 py-20 max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <LayoutDashboard size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight mb-2">Admin Dashboard</h1>
              <p className="text-secondary font-medium">Create and manage your technical insights</p>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-dark/50 border border-border rounded-[2.5rem] p-8 md:p-12 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Grid sections for metadata */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-secondary">
                    <FileText size={16} className="text-primary" />
                    Blog Title
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. Mastering Advanced React Patterns"
                    className="w-full px-6 py-4 bg-light dark:bg-dark border border-border rounded-2xl focus:outline-none focus:border-primary font-bold text-lg transition-all"
                  />
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-secondary">
                    <Tag size={16} className="text-primary" />
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-6 py-4 bg-light dark:bg-dark border border-border rounded-2xl focus:outline-none focus:border-primary font-bold transition-all appearance-none"
                  >
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-secondary">
                    <ImageIcon size={16} className="text-primary" />
                    Cover Image URL
                  </label>
                  <input
                    required
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-6 py-4 bg-light dark:bg-dark border border-border rounded-2xl focus:outline-none focus:border-primary font-bold transition-all"
                  />
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-secondary">
                    <Clock size={16} className="text-primary" />
                    Read Time
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    placeholder="e.g. 5 min read"
                    className="w-full px-6 py-4 bg-light dark:bg-dark border border-border rounded-2xl focus:outline-none focus:border-primary font-bold transition-all"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-secondary">
                  <Send size={16} className="text-primary" />
                  Excerpt (Short Summary)
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Give readers a quick taste of what to expect..."
                  className="w-full px-6 py-4 bg-light dark:bg-dark border border-border rounded-2xl focus:outline-none focus:border-primary font-medium transition-all resize-none"
                />
              </div>

              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-secondary">
                  <FileText size={16} className="text-primary" />
                  Full Content (Rich Text)
                </label>
                <div className="min-h-[400px]">
                  <ReactQuill
                    theme="snow"
                    value={formData.content}
                    onChange={(content) => setFormData({ ...formData, content })}
                    modules={quillModules}
                    placeholder="Share your deep knowledge here..."
                  />
                </div>
              </div>

              <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6">
                 {success && (
                   <motion.div 
                     initial={{ opacity: 0, x: -20 }}
                     animate={{ opacity: 1, x: 0 }}
                     className="bg-green-500/10 text-green-500 px-6 py-3 rounded-xl font-bold border border-green-500/20"
                   >
                     🚀 Blog post published successfully!
                   </motion.div>
                 )}
                 <div className="flex-1" />
                 <button
                  disabled={loading}
                  type="submit"
                  className="w-full md:w-auto px-12 py-5 bg-primary text-white font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-xl shadow-primary/20 flex items-center justify-center gap-4"
                >
                  {loading ? 'Publishing...' : 'Publish Post'}
                  {!loading && <Send size={20} />}
                </button>
              </div>
            </form>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
