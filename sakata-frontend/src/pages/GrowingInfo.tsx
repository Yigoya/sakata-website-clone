import React, { useState, useEffect } from 'react';
import { servicesAPI, GrowingArticle } from '../api/client';
import { ArrowRight } from 'lucide-react';

const articleImages: Record<string, string> = {
  'getting-started-vegetable-seeds': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600',
  'tomato-growing-guide': 'https://images.unsplash.com/photo-1592921870789-04563d55041c?w=600',
  'butternut-squash-best-practices': 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=600',
  'flower-seed-production-tips': 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=600',
  'pest-disease-management': 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600',
  'irrigation-water-management': 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=600',
};

const GrowingInfo: React.FC = () => {
  const [articles, setArticles] = useState<GrowingArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<GrowingArticle | null>(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    servicesAPI.getGrowingInfo().then((res) => {
      setArticles(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(articles.map((a) => a.category)))];
  const filtered = filter === 'All' ? articles : articles.filter((a) => a.category === filter);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-600 to-green-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Growing Information</h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Expert articles and guides to help you get the best results from your crops
          </p>
        </div>
      </section>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedArticle(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="h-64 overflow-hidden rounded-t-2xl">
              <img
                src={articleImages[selectedArticle.slug] || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600'}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8">
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium mb-3">
                {selectedArticle.category}
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedArticle.title}</h2>
              <p className="text-gray-600 leading-relaxed">{selectedArticle.content}</p>
              <button
                onClick={() => setSelectedArticle(null)}
                className="mt-6 px-6 py-2 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter */}
      <section className="py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === cat
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-2xl h-80 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border cursor-pointer group"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="h-48 overflow-hidden bg-gray-100">
                    <img
                      src={articleImages[article.slug] || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400'}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium mb-3">
                      {article.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4">{article.excerpt}</p>
                    <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                      Read More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default GrowingInfo;
