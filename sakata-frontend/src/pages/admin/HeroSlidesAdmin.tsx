import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminContentAPI, HeroSlide } from '../../api/client';
import ImageUpload from '../../components/ImageUpload';

const HeroSlidesAdmin: React.FC = () => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [editing, setEditing] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState<Partial<HeroSlide>>({});

  useEffect(() => {
    loadSlides();
  }, []);

  const loadSlides = async () => {
    try {
      const res = await adminContentAPI.getHeroSlides();
      setSlides(res.data);
    } catch (error) {
      console.error('Failed to load slides:', error);
    }
  };

  const handleCreate = () => {
    setCreating(true);
    setFormData({ title: '', subtitle: '', cta_text: '', cta_link: '', image_url: '', order: 0, is_active: true });
  };

  const handleEdit = (slide: HeroSlide) => {
    setEditing(slide.id);
    setFormData(slide);
  };

  const handleSave = async () => {
    try {
      if (!formData.image_url) {
        alert('Please upload an image');
        return;
      }
      
      if (creating) {
        await adminContentAPI.createHeroSlide(formData as Omit<HeroSlide, 'id'>);
      } else if (editing) {
        await adminContentAPI.updateHeroSlide(editing, formData);
      }
      setCreating(false);
      setEditing(null);
      setFormData({});
      loadSlides();
    } catch (error) {
      console.error('Failed to save:', error);
      alert('Failed to save slide');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this slide?')) return;
    try {
      await adminContentAPI.deleteHeroSlide(id);
      loadSlides();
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="p-2 hover:bg-white rounded-lg transition-colors border border-gray-200"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Hero Slides Management</h1>
              <p className="text-gray-600 mt-1">Manage homepage carousel slides</p>
            </div>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Slide
          </button>
        </div>

        {(creating || editing) && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
            <h3 className="text-xl font-semibold mb-6 text-gray-900">
              {creating ? 'Create New Slide' : 'Edit Slide'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Title"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Subtitle"
                value={formData.subtitle || ''}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="CTA Text"
                value={formData.cta_text || ''}
                onChange={(e) => setFormData({ ...formData, cta_text: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="CTA Link"
                value={formData.cta_link || ''}
                onChange={(e) => setFormData({ ...formData, cta_link: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <div className="md:col-span-2">
                <ImageUpload
                  currentImage={formData.image_url}
                  onImageChange={(url) => setFormData({ ...formData, image_url: url })}
                  label="Slide Image"
                />
              </div>
              <input
                type="number"
                placeholder="Order"
                value={formData.order || 0}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <label className="flex items-center gap-3 px-4 py-3 border border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={formData.is_active || false}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                />
                <span className="font-medium text-gray-700">Active</span>
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 shadow-lg transition-all"
              >
                <Save className="w-4 h-4" />
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6">
          {slides.map((slide) => (
            <div key={slide.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between p-6">
                <div className="flex gap-6 flex-1">
                  <img src={slide.image_url} alt={slide.title} className="w-40 h-40 object-cover rounded-xl shadow-md" />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{slide.title} - {slide.subtitle}</h3>
                    <p className="text-gray-600 mb-3">
                      <span className="font-medium">CTA:</span> {slide.cta_text} → {slide.cta_link}
                    </p>
                    <div className="flex gap-6 text-sm">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                        Order: {slide.order}
                      </span>
                      <span className={`px-3 py-1 rounded-full font-medium ${slide.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {slide.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(slide)}
                    className="p-3 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(slide.id)}
                    className="p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  >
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

export default HeroSlidesAdmin;
