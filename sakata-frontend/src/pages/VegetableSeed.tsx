import React, { useState, useEffect } from 'react';
import { contentAPI, VegetableSeed } from '../api/client';

const VegetableSeedPage: React.FC = () => {
  const [vegetables, setVegetables] = useState<VegetableSeed[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contentAPI.getVegetableSeeds().then((res) => {
      setVegetables(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Pink Wave */}
      <section className="relative bg-white py-20 overflow-hidden">
        {/* Pink Curved Wave Background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice">
            <path
              d="M 0,0 L 0,350 Q 200,300 400,280 T 800,220 L 1440,180 L 1440,0 Z"
              fill="url(#pinkGradientVeg)"
              opacity="0.4"
            />
            <defs>
              <linearGradient id="pinkGradientVeg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fce7f3" />
                <stop offset="50%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#f9a8d4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold text-green-600 text-center mb-16">
            Vegetables
          </h1>

          {/* Vegetables Grid - Simple Layout */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="w-full aspect-square bg-gray-200 rounded-3xl mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {vegetables.map((veg) => (
                <div key={veg.id} className="text-center">
                  <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow mb-4">
                    <img
                      src={veg.image_url}
                      alt={veg.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-green-600 font-semibold text-lg">
                    {veg.name}
                  </h3>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default VegetableSeedPage;
