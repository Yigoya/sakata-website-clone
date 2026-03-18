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
    <div>
      <section className="bg-gradient-to-br from-green-600 to-green-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">{article.title}</h1>
          <div className="flex items-center justify-center gap-2 text-green-100">
            <Calendar className="w-4 h-4" />
            <span>{article.date}</span>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <button onClick={() => navigate('/news')} className="flex items-center gap-2 text-green-600 font-medium mb-8 hover:text-green-700">
            <ArrowLeft className="w-4 h-4" /> Back to News
          </button>
          {article.image_url && (
            <div className="rounded-2xl overflow-hidden mb-8 h-80">
              <img src={article.image_url} alt={article.title} className="w-full h-full object-cover" />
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
    <div>
      <section className="bg-gradient-to-br from-green-600 to-green-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">News & Events</h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Stay informed with the latest news, upcoming events, and updates from Sakata
          </p>
        </div>
      </section>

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
              {articles.map((article) => (
                <div key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border group">
                  <div className="h-48 overflow-hidden bg-gray-100">
                    <img
                      src={article.image_url || 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-pink-600 text-sm font-medium mb-3">{article.date}</p>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">{article.excerpt}</p>
                    <Link
                      to={`/news/${article.slug}`}
                      className="text-green-600 text-sm font-medium flex items-center gap-1 hover:text-green-700"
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
