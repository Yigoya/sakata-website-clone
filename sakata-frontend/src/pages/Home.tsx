import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { newsAPI, contentAPI, HeroSlide, AboutSection, NewsArticle } from '../api/client';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [about, setAbout] = useState<AboutSection | null>(null);
  const [news, setNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    // Load hero slides
    contentAPI.getHeroSlides().then((res) => setHeroSlides(res.data)).catch(() => {});
    
    // Load about section
    contentAPI.getAbout().then((res) => setAbout(res.data)).catch(() => {});
    
    // Load news
    newsAPI.getAll().then((res) => setNews(res.data.slice(0, 3))).catch(() => {});
  }, []);

  useEffect(() => {
    if (heroSlides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const slide = heroSlides[currentSlide];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {slide && (
        <section className="relative bg-white min-h-[700px] overflow-hidden">
          {/* Pink Curved Wave Background */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice">
              <path
                d="M 0,0 L 0,350 Q 200,300 400,280 T 800,220 L 1440,180 L 1440,0 Z"
                fill="url(#pinkGradientHome)"
                opacity="0.4"
              />
              <defs>
                <linearGradient id="pinkGradientHome" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fce7f3" />
                  <stop offset="50%" stopColor="#fbcfe8" />
                  <stop offset="100%" stopColor="#f9a8d4" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between min-h-[700px] py-12 gap-16">
              {/* Left - Perfect Circle Image */}
              <div className="lg:w-1/2 flex justify-center relative">
                <div className="w-[450px] h-[450px] lg:w-[550px] lg:h-[550px] rounded-full overflow-hidden shadow-2xl">
                  <img
                    src={slide.image_url}
                    alt={slide.subtitle}
                    className="w-full h-full object-cover transition-all duration-700"
                  />
                </div>
              </div>

              {/* Right - Text Content */}
              <div className="lg:w-1/2 text-center lg:text-left relative z-10">
                <p className="text-pink-600 text-2xl lg:text-3xl font-medium mb-3">{slide.title}</p>
                <h1 className="text-5xl lg:text-7xl font-bold text-green-600 mb-10 leading-tight">{slide.subtitle}</h1>
                <Link
                  to={slide.cta_link}
                  className="inline-block px-10 py-3.5 bg-pink-600 text-white rounded-full font-medium hover:bg-pink-700 transition-colors text-lg shadow-lg"
                >
                  {slide.cta_text}
                </Link>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          {heroSlides.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors z-20"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors z-20"
                aria-label="Next slide"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      idx === currentSlide ? 'bg-pink-600' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* About Section */}
      {about && (
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="border-2 border-dashed border-gray-200 rounded-3xl p-8 lg:p-12">
              <h2 className="text-pink-600 text-xl lg:text-2xl font-medium mb-2">
                {about.heading}
              </h2>
              <h3 className="text-2xl lg:text-4xl font-bold text-green-600 mb-6">
                {about.subheading}
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                {about.description}
              </p>
              <Link
                to={about.cta_link}
                className="inline-block px-8 py-3 bg-pink-600 text-white rounded-full font-medium hover:bg-pink-700 transition-colors"
              >
                {about.cta_text}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Latest News */}
      {news.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-pink-600 text-lg font-medium">Latest</p>
              <h2 className="text-4xl font-bold text-green-600 mb-4">News</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {news.map((article) => (
                <div key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={article.image_url || 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-pink-600 text-sm font-medium mb-3">{article.date}</p>
                    <p className="text-gray-600 text-xs line-clamp-3 mb-4">{article.excerpt}</p>
                    <Link
                      to={`/news/${article.slug}`}
                      className="text-green-600 text-sm font-medium hover:text-green-700"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
