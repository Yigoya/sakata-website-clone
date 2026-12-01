import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminSeedsAPI, VegetableSeed } from '../../api/client';
import ImageUpload from '../../components/ImageUpload';

const VegetableSeedsAdmin: React.FC = () => {
  const [seeds, setSeeds] = useState<VegetableSeed[]>([]);
  const [editing, setEditing] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState<Partial<VegetableSeed>>({});

  useEffect(() => {
    loadSeeds();
  }, []);

  const loadSeeds = async () => {
    try {
      const res = await adminSeedsAPI.getVegetableSeeds();
      setSeeds(res.data);
    } catch (error) {
      console.error('Failed to load seeds:', error);
    }
  };

  const handleCreate = () => {
    setCreating(true);
    setFormData({ name: '', category: '', image_url: '', description: '', order: 0, is_active: true });
  };

  const handleEdit = (seed: VegetableSeed) => {
    setEditing(seed.id);
    setFormData(seed);
  };

  const handleSave = async () => {
    try {
      if (!formData.image_url) {
        alert('Please upload an image');
        return;
      }
      
      if (creating) {
        await adminSeedsAPI.createVegetableSeed(formData as Omit<VegetableSeed, 'id' | 'created_at'>);
      } else if (editing) {
        await adminSeedsAPI.updateVegetableSeed(editing, formData);
      }
      setCreating(false);
      setEditing(null);
      setFormData({});
      loadSeeds();
    } catch (error) {
      console.error('Failed to save:', error);
      alert('Failed to save vegetable seed');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this vegetable seed?')) return;
    try {
      await adminSeedsAPI.deleteVegetableSeed(id);
      loadSeeds();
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
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/admin" className="p-2 hover:bg-white rounded-lg transition-colors border border-gray-200">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Vegetable Seeds Management</h1>
              <p className="text-gray-600 mt-1">Manage vegetable seed catalog</p>
            </div>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl hover:from-emerald-700 hover:to-green-700 shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Vegetable Seed
          </button>
        </div>

        {(creating || editing) && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
            <h3 className="text-xl font-semibold mb-6 text-gray-900">{creating ? 'Create New Vegetable Seed' : 'Edit Vegetable Seed'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Category"
                value={formData.category || ''}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <div className="md:col-span-2">
                <ImageUpload
                  currentImage={formData.image_url}
                  onImageChange={(url) => setFormData({ ...formData, image_url: url })}
                  label="Vegetable Image"
                />
              </div>
              <textarea
                placeholder="Description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent md:col-span-2"
                rows={3}
              />
              <input
                type="number"
                placeholder="Order"
                value={formData.order || 0}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <label className="flex items-center gap-3 px-4 py-3 border border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={formData.is_active || false}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-5 h-5 text-emerald-600 rounded focus:ring-2 focus:ring-emerald-500"
                />
                <span className="font-medium text-gray-700">Active</span>
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl hover:from-emerald-700 hover:to-green-700 shadow-lg transition-all">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {seeds.map((seed) => (
            <div key={seed.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
              <img src={seed.image_url} alt={seed.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">{seed.name}</h3>
                <p className="text-sm text-gray-600 mt-1">Category: {seed.category}</p>
                {seed.description && <p className="text-sm text-gray-500 mt-2 line-clamp-2">{seed.description}</p>}
                <div className="flex gap-2 mt-2 text-sm text-gray-500">
                  <span>Order: {seed.order}</span>
                  <span className={seed.is_active ? 'text-green-600' : 'text-red-600'}>
                    {seed.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => handleEdit(seed)} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  <button onClick={() => handleDelete(seed.id)} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                    <Trash2 className="w-4 h-4" />
                    Delete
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

export default VegetableSeedsAdmin;
