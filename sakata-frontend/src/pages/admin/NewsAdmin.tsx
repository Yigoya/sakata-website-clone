import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminNewsAPI, NewsArticle } from '../../api/client';
import ImageUpload from '../../components/ImageUpload';

const NewsAdmin: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [editing, setEditing] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState<Partial<NewsArticle>>({});

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const res = await adminNewsAPI.getAll();
      setArticles(res.data);
    } catch (error) {
      console.error('Failed to load articles:', error);
    }
  };

  const handleCreate = () => {
    setCreating(true);
    setFormData({ title: '', slug: '', excerpt: '', content: '', image_url: '', date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) });
  };

  const handleEdit = (article: NewsArticle) => {
    setEditing(article.id);
    setFormData(article);
  };

  const handleSave = async () => {
    try {
      if (!formData.image_url) {
        alert('Please upload an image');
        return;
      }
      
      if (creating) {
        await adminNewsAPI.create(formData as Omit<NewsArticle, 'id' | 'created_at'>);
      } else if (editing) {
        await adminNewsAPI.update(editing, formData);
      }
      setCreating(false);
      setEditing(null);
      setFormData({});
      loadArticles();
    } catch (error: any) {
      console.error('Failed to save:', error);
      alert(error.response?.data?.detail || 'Failed to save article');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    try {
      await adminNewsAPI.delete(id);
      loadArticles();
    } catch (error) {
      console.error('Failed to delete:', error);
    }
  };

  const handleCancel = () => {
    setCreating(false);
    setEditing(null);
    setFormData({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/admin" className="p-2 hover:bg-white rounded-lg transition-colors border border-gray-200">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">News Articles Management</h1>
              <p className="text-gray-600 mt-1">Manage news and announcements</p>
            </div>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Article
          </button>
        </div>

        {(creating || editing) && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
            <h3 className="text-xl font-semibold mb-6 text-gray-900">{creating ? 'Create New Article' : 'Edit Article'}</h3>
            <div className="grid grid-cols-1 gap-6">
              <input
                type="text"
                placeholder="Title"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Slug (URL-friendly, e.g., my-article-title)"
                value={formData.slug || ''}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Date (e.g., Mar 10, 2026)"
                value={formData.date || ''}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <ImageUpload
                currentImage={formData.image_url}
                onImageChange={(url) => setFormData({ ...formData, image_url: url })}
                label="Article Image"
              />
              <textarea
                placeholder="Excerpt (short summary)"
                value={formData.excerpt || ''}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                rows={3}
              />
              <textarea
                placeholder="Content (full article)"
                value={formData.content || ''}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                rows={8}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-lg transition-all">
                <Save className="w-4 h-4" />
                Save
              </button>
              <button onClick={handleCancel} className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
                <X className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          {articles.map((article) => (
            <div key={article.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex gap-4 flex-1">
                  {article.image_url && (
                    <img src={article.image_url} alt={article.title} className="w-32 h-32 object-cover rounded-lg" />
                  )}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">{article.title}</h3>
                    <p className="text-pink-600 text-sm mt-1">{article.date}</p>
                    <p className="text-gray-600 mt-2 line-clamp-2">{article.excerpt}</p>
                    <p className="text-gray-400 text-sm mt-2">Slug: {article.slug}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(article)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleDelete(article.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsAdmin;
