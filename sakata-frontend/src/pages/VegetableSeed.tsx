import React, { useState, useEffect } from 'react';
import { servicesAPI, VegetableCategory } from '../api/client';
import { Download, MapPin } from 'lucide-react';

const vegetableImages: Record<string, string> = {
  beans: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400',
  beetroot: 'https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?w=400',
  broccoli: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400',
  cabbage: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400',
  carrot: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400',
  cauliflower: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400',
  cucumber: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400',
  eggplant: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=400',
  lettuce: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400',
  okra: 'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=400',
  onion: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400',
  pumpkin: 'https://images.unsplash.com/photo-1509622905150-fa66d3906e09?w=400',
  spinach: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
  tomato: 'https://images.unsplash.com/photo-1592921870789-04563d55041c?w=400',
  watermelon: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400',
  'squash-butternut': 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400',
  'hot-pepper': 'https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?w=400',
  'sweet-pepper': 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400',
  sweetcorn: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400',
  radish: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400',
};

const VegetableSeed: React.FC = () => {
  const [vegetables, setVegetables] = useState<VegetableCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    servicesAPI.getVegetables().then((res) => {
      setVegetables(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-600 to-green-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Professional Vegetables</h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Over 27 crops with more than 200 varieties bred for Southern African conditions
          </p>
        </div>
      </section>

      {/* Vegetable Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-2xl h-48 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {vegetables.map((veg) => (
                <div
                  key={veg.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border cursor-pointer"
                >
                  <div className="h-36 overflow-hidden bg-gray-100">
                    <img
                      src={vegetableImages[veg.slug] || `https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400`}
                      alt={veg.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900 text-sm group-hover:text-green-600 transition-colors">
                      {veg.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Download Catalogue */}
      <section className="py-16 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Download className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Download Our Vegetable Catalogue</h2>
          <p className="text-gray-600 mb-6">
            Get our comprehensive vegetable seed catalogue with all varieties, specifications, and growing recommendations.
          </p>
          <button className="px-8 py-3 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors">
            Download PDF Catalogue
          </button>
        </div>
      </section>

      {/* Distributor Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Vegetable Seed Distributor Map</h2>
            <p className="text-gray-600">Find your nearest Sakata distributor</p>
          </div>
          <div className="bg-gray-100 rounded-2xl p-8 text-center">
            <MapPin className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Sakata Seed Head Office</h3>
            <p className="text-gray-600 mb-1">Teesdale Estate, Lanseria</p>
            <p className="text-gray-600 mb-1">Tel: 011 548-2800</p>
            <p className="text-gray-600 mb-4">Email: info.saf@sakata.eu</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-green-600 mb-1">Western Cape</h4>
                <p className="text-sm text-gray-600">Somerset West: 021 850 0011</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-green-600 mb-1">KwaZulu-Natal</h4>
                <p className="text-sm text-gray-600">McDonald Seeds: 033 346 0121</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-green-600 mb-1">Limpopo</h4>
                <p className="text-sm text-gray-600">Tom Burke: 071 869 8392</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VegetableSeed;
