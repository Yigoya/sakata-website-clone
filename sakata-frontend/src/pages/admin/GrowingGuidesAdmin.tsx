import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminSeedsAPI, GrowingGuide } from '../../api/client';
import ImageUpload from '../../components/ImageUpload';

const GrowingGuidesAdmin: React.FC = () => {
  const [guides, setGuides] = useState<GrowingGuide[]>([]);
  const [editing, setEditing] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState<Partial<GrowingGuide>>({});

  useEffect(() => {
    loadGuides();
  }, []);

  const loadGuides = async () => {
    try {
      const res = await adminSeedsAPI.getGrowingGuides();
      setGuides(res.data);
    } catch (error) {
      console.error('Failed to load guides:', error);
    }
  };

  const handleCreate = () => {
    setCreating(true);
    setFormData({ title: '', category: '', image_url: '', excerpt: '', content: '', author: '', read_time: '', is_active: true });
  };

  const handleEdit = (guide: GrowingGuide) => {
    setEditing(guide.id);
    setFormData(guide);
  };

  const handleSave = async () => {
    try {
      if (!formData.image_url) {
        alert('Please upload an image');
        return;
      }
      
      if (creating) {
        await adminSeedsAPI.createGrowingGuide(formData as Omit<GrowingGuide, 'id' | 'created_at' | 'updated_at'>);
      } else if (editing) {
        await adminSeedsAPI.updateGrowingGuide(editing, formData);
      }
      setCreating(false);
      setEditing(null);
      setFormData({});
      loadGuides();
    } catch (error) {
      console.error('Failed to save:', error);
      alert('Failed to save growing guide');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this growing guide?')) return;
    try {
      await adminSeedsAPI.deleteGrowingGuide(id);
      loadGuides();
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
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/admin" className="p-2 hover:bg-white rounded-lg transition-colors border border-gray-200">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Growing Guides Management</h1>
              <p className="text-gray-600 mt-1">Manage growing information articles</p>
            </div>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Growing Guide
          </button>
        </div>

        {(creating || editing) && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
            <h3 className="text-xl font-semibold mb-6 text-gray-900">{creating ? 'Create New Growing Guide' : 'Edit Growing Guide'}</h3>
            <div className="grid grid-cols-1 gap-6">
              <input
                type="text"
                placeholder="Title"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <div className="grid grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Category"
                  value={formData.category || ''}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Author"
                  value={formData.author || ''}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>
              <input
                type="text"
                placeholder="Read Time (e.g., 5 min read)"
                value={formData.read_time || ''}
                onChange={(e) => setFormData({ ...formData, read_time: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <ImageUpload
                currentImage={formData.image_url}
                onImageChange={(url) => setFormData({ ...formData, image_url: url })}
                label="Guide Image"
              />
              <textarea
                placeholder="Excerpt (short summary)"
                value={formData.excerpt || ''}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                rows={3}
              />
              <textarea
                placeholder="Content (full guide)"
                value={formData.content || ''}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                rows={8}
              />
              <label className="flex items-center gap-3 px-4 py-3 border border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={formData.is_active || false}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-5 h-5 text-cyan-600 rounded focus:ring-2 focus:ring-cyan-500"
                />
                <span className="font-medium text-gray-700">Active</span>
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-700 hover:to-blue-700 shadow-lg transition-all">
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
          {guides.map((guide) => (
            <div key={guide.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex gap-4 flex-1">
                  <img src={guide.image_url} alt={guide.title} className="w-32 h-32 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">{guide.title}</h3>
                    <div className="flex gap-4 mt-1 text-sm text-gray-600">
                      <span>Category: {guide.category}</span>
                      {guide.author && <span>By {guide.author}</span>}
                      {guide.read_time && <span>{guide.read_time}</span>}
                    </div>
                    {guide.excerpt && <p className="text-gray-600 mt-2 line-clamp-2">{guide.excerpt}</p>}
                    <div className="flex gap-2 mt-2 text-sm">
                      <span className={guide.is_active ? 'text-green-600' : 'text-red-600'}>
                        {guide.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(guide)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleDelete(guide.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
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

export default GrowingGuidesAdmin;
