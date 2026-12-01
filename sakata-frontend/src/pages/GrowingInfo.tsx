import React, { useState, useEffect } from 'react';
import { contentAPI, GrowingGuide } from '../api/client';
import { X } from 'lucide-react';

const GrowingInfo: React.FC = () => {
  const [articles, setArticles] = useState<GrowingGuide[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<GrowingGuide[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<GrowingGuide | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Vegetables', 'Flowers', 'Pest Management', 'Irrigation', 'General'];

  useEffect(() => {
    contentAPI.getGrowingGuides().then((res) => {
      setArticles(res.data);
      setFilteredArticles(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredArticles(articles);
    } else {
      setFilteredArticles(articles.filter(a => a.category === activeCategory));
    }
  }, [activeCategory, articles]);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Pink Wave and Circular Image */}
      <section className="relative bg-white py-16 overflow-hidden min-h-[600px]">
        {/* Pink Curved Wave Background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice">
            <path
              d="M 0,0 L 0,350 Q 200,300 400,280 T 800,220 L 1440,180 L 1440,0 Z"
              fill="url(#pinkGradientGrowing)"
              opacity="0.4"
            />
            <defs>
              <linearGradient id="pinkGradientGrowing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fce7f3" />
                <stop offset="50%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#f9a8d4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between min-h-[500px] gap-16">
            {/* Left - Circular Image */}
            <div className="lg:w-1/2 flex justify-center">
              <div className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] rounded-full overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1592921870789-04563d55041c?w=800&q=80"
                  alt="Growing Information"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right - Text Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <h1 className="text-5xl lg:text-6xl font-bold text-green-600 mb-4 leading-tight">
                Growing<br />Information
              </h1>
              <p className="text-pink-600 text-xl lg:text-2xl font-medium">
                To support your growing success
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedArticle(null)}>
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-72 overflow-hidden">
              <img
                src={selectedArticle.image_url}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto max-h-[calc(85vh-18rem)]">
              <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
                {selectedArticle.category}
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{selectedArticle.title}</h2>
              {selectedArticle.author && (
                <p className="text-gray-500 mb-4">By {selectedArticle.author} {selectedArticle.read_time && `• ${selectedArticle.read_time}`}</p>
              )}
              {selectedArticle.excerpt && (
                <p className="text-gray-700 font-medium mb-4">{selectedArticle.excerpt}</p>
              )}
              <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">{selectedArticle.content}</p>
            </div>
          </div>
        </div>
      )}

      {/* Technical Articles Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-green-600 mb-4">Technical articles</h2>
            <p className="text-pink-600 text-lg">
              Find information about physiological disorders, seedlings, crop production, etc.
            </p>
          </div>

          {/* Circular Category Icons */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-32 h-32 bg-gray-100 rounded-full animate-pulse mb-4" />
                  <div className="h-4 w-24 bg-gray-100 rounded animate-pulse" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
              {filteredArticles.slice(0, 6).map((article) => (
                <div
                  key={article.id}
                  className="flex flex-col items-center group cursor-pointer"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="w-32 h-32 rounded-full overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 mb-4 group-hover:scale-105">
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-center font-semibold text-pink-600 text-sm group-hover:text-pink-700">
                    {article.category}
                  </h3>
                  <p className="text-center text-green-600 text-xs mt-1">
                    {article.title.split(' ').slice(0, 3).join(' ')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Sowing Guides Section */}
      <section className="py-16 bg-gray-50 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-green-600 mb-4">Sowing guides</h2>
            <p className="text-pink-600 text-lg max-w-3xl mx-auto">
              Our detailed sowing guides for each region of South Africa is available to download. Get in contact with us for more information.
            </p>
          </div>
          <div className="border-t-2 border-gray-200 pt-8"></div>
        </div>
      </section>
    </div>
  );
};

export default GrowingInfo;
