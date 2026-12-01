import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { newsAPI, NewsArticle } from '../api/client';
import { ArrowRight, ArrowLeft, Calendar } from 'lucide-react';

const NewsDetail: React.FC<{ slug: string }> = ({ slug }) => {
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    newsAPI.getBySlug(slug).then((res) => {
      setArticle(res.data);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
      navigate('/news');
    });
  }, [slug, navigate]);

  if (loading) return <div className="py-20 text-center text-gray-500">Loading...</div>;
  if (!article) return <div className="py-20 text-center text-gray-500">Article not found</div>;

  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 bg-gradient-to-br from-pink-50 via-white to-pink-50">
        <div className="max-w-4xl mx-auto px-4">
          <button 
            onClick={() => navigate('/news')} 
            className="flex items-center gap-2 text-green-600 font-medium mb-8 hover:text-green-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to News
          </button>
          <h1 className="text-4xl lg:text-5xl font-bold text-green-600 mb-4">{article.title}</h1>
          <div className="flex items-center gap-2 text-pink-600 font-medium">
            <Calendar className="w-4 h-4" />
            <span>{article.date}</span>
          </div>
        </div>
      </section>
      
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          {article.image_url && (
            <div className="rounded-3xl overflow-hidden mb-8 shadow-lg">
              <img src={article.image_url} alt={article.title} className="w-full h-96 object-cover" />
            </div>
          )}
          <div className="prose max-w-none">
            <p className="text-gray-700 text-lg leading-relaxed">{article.content}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

const NewsList: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsAPI.getAll().then((res) => {
      setArticles(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Pink Wave Background */}
      <section className="relative bg-white py-16 overflow-hidden">
        {/* Pink Curved Wave Background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice">
            <path
              d="M 0,0 L 0,350 Q 200,300 400,280 T 800,220 L 1440,180 L 1440,0 Z"
              fill="url(#pinkGradientNews)"
              opacity="0.4"
            />
            <defs>
              <linearGradient id="pinkGradientNews" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fce7f3" />
                <stop offset="50%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#f9a8d4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold text-green-600 text-center mb-4">
            News & Events
          </h1>
          <p className="text-pink-600 text-lg text-center max-w-2xl mx-auto">
            Stay informed with the latest news, upcoming events, and updates from Sakata
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-3xl h-96 animate-pulse" />
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No news articles available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <div 
                  key={article.id} 
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border group"
                >
                  <div className="h-56 overflow-hidden bg-gray-100">
                    <img
                      src={article.image_url || 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600'}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-pink-600 text-sm font-medium mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4 leading-relaxed">{article.excerpt}</p>
                    <Link
                      to={`/news/${article.slug}`}
                      className="text-green-600 text-sm font-semibold flex items-center gap-1 hover:text-green-700 transition-colors"
                    >
                      Read More <ArrowRight className="w-4 h-4" />
                    </Link>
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

const News: React.FC = () => {
  const { slug } = useParams();
  if (slug) return <NewsDetail slug={slug} />;
  return <NewsList />;
};

export default News;
