import React, { useState, useEffect } from 'react';
import { servicesAPI, FlowerCategory } from '../api/client';
import { Download, Flower2 } from 'lucide-react';

const flowerImages: Record<string, string> = {
  'cut-flowers': 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=400',
  'pot-plants': 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400',
  'bedding-plants': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
  'cuttings': 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=400',
};

const FlowerSeed: React.FC = () => {
  const [flowers, setFlowers] = useState<FlowerCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    servicesAPI.getFlowers().then((res) => {
      setFlowers(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-pink-500 to-pink-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Professional Flowers</h1>
          <p className="text-pink-100 text-lg max-w-2xl mx-auto">
            Premium flower seed varieties for commercial growers and professional landscapers
          </p>
        </div>
      </section>

      {/* Flower Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-2xl h-64 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {flowers.map((flower) => (
                <div
                  key={flower.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border cursor-pointer"
                >
                  <div className="h-48 overflow-hidden bg-gray-100">
                    <img
                      src={flowerImages[flower.slug] || 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=400'}
                      alt={flower.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <Flower2 className="w-8 h-8 text-pink-500 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-pink-600 transition-colors">
                      {flower.name}
                    </h3>
                    <p className="text-gray-600 text-sm mt-2">{flower.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Download Catalogue */}
      <section className="py-16 bg-pink-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Download className="w-12 h-12 text-pink-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Download Our Flower Catalogues</h2>
          <p className="text-gray-600 mb-6">
            Explore our complete range of professional flower varieties with detailed specifications.
          </p>
          <button className="px-8 py-3 bg-pink-600 text-white rounded-full font-medium hover:bg-pink-700 transition-colors">
            Download PDF Catalogue
          </button>
        </div>
      </section>

      {/* Distributor Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Flower Seed Distributor Map</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-pink-600 mb-4">National Distributors</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border shadow-sm">
                  <h4 className="font-semibold text-gray-900">Ball Straathof</h4>
                  <p className="text-sm text-gray-600">1550 Printech Avenue, Honeydew</p>
                  <p className="text-sm text-gray-600">Tel: 011 794 2316</p>
                </div>
                <div className="bg-white rounded-xl p-4 border shadow-sm">
                  <h4 className="font-semibold text-gray-900">Interseeds</h4>
                  <p className="text-sm text-gray-600">Hercules, Pretoria</p>
                  <p className="text-sm text-gray-600">Tel: 012 376 4287</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-pink-600 mb-4">Regional Distributors</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border shadow-sm">
                  <h4 className="font-semibold text-gray-900">Garden Thyme Nursery</h4>
                  <p className="text-sm text-gray-600">141 Inanda Rd, Waterfall, Durban</p>
                  <p className="text-sm text-gray-600">Tel: +27 66 289 2384</p>
                </div>
                <div className="bg-white rounded-xl p-4 border shadow-sm">
                  <h4 className="font-semibold text-gray-900">Floriseeds CC</h4>
                  <p className="text-sm text-gray-600">Barrydale</p>
                  <p className="text-sm text-gray-600">Cell: 083 627 4511</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-xs text-gray-500 text-center">
            Disclaimer: All information given is intended for general guidance only and is believed to be accurate.
            Cultural details are based on Northern Hemisphere conditions and Sakata cannot be held responsible for
            any crop damage related to the information given herein.
          </p>
        </div>
      </section>
    </div>
  );
};

export default FlowerSeed;
