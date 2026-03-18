import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { newsAPI, NewsArticle } from '../api/client';

const heroSlides = [
  {
    title: 'Commercial',
    subtitle: 'Vegetable Seeds',
    cta: 'View Catalogue',
    link: '/vegetable-seed',
    image: 'https://images.unsplash.com/photo-1566385101042-1a0aa4c1c900?w=800',
    bg: 'from-pink-100 to-white',
  },
  {
    title: 'Professional',
    subtitle: 'Flower Seeds',
    cta: 'View Catalogue',
    link: '/flower-seed',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=800',
    bg: 'from-green-50 to-white',
  },
  {
    title: 'Latest',
    subtitle: 'News & Events',
    cta: 'Read our news',
    link: '/news',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800',
    bg: 'from-yellow-50 to-white',
  },
  {
    title: 'Expert',
    subtitle: 'Growing Information',
    cta: 'View articles & guides',
    link: '/growing-info',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
    bg: 'from-blue-50 to-white',
  },
];

const newDevelopments = [
  { name: 'Squash Butternut', variety: 'Mieluna', image: 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400' },
  { name: 'Hot Pepper', variety: 'Chaak*', image: 'https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?w=400' },
  { name: 'Tomato', variety: 'Emma*', image: 'https://images.unsplash.com/photo-1592921870789-04563d55041c?w=400' },
  { name: 'Cabbage', variety: 'Powerslam', image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400' },
  { name: 'Cucumber', variety: 'Colossos*', image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400' },
  { name: 'Squash Other', variety: 'Crown*', image: 'https://images.unsplash.com/photo-1517868163143-6eb9e0bfa5fe?w=400' },
];

const partners = [
  'Agriculture, Forestry & Fisheries',
  'Seedling Growers Association',
  'SANSOR',
  'SABS',
  'McDonald Seeds',
  'MayFord',
];

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [news, setNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    newsAPI.getAll().then((res) => setNews(res.data.slice(0, 3))).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const slide = heroSlides[currentSlide];

  return (
    <div>
      {/* Hero Section */}
      <section className={`relative bg-gradient-to-br ${slide.bg} overflow-hidden`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center min-h-[500px] lg:min-h-[600px] py-12">
            {/* Image */}
            <div className="lg:w-1/2 flex justify-center relative">
              <div className="w-72 h-72 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-8 border-white/50">
                <img
                  src={slide.image}
                  alt={slide.subtitle}
                  className="w-full h-full object-cover transition-all duration-700"
                />
              </div>
              {/* Decorative pink blob */}
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl -z-10" />
            </div>

            {/* Text */}
            <div className="lg:w-1/2 text-center lg:text-left mt-8 lg:mt-0">
              <p className="text-green-600 text-xl lg:text-2xl font-medium mb-2">{slide.title}</p>
              <h1 className="text-4xl lg:text-6xl font-bold text-pink-600 mb-6">{slide.subtitle}</h1>
              <Link
                to={slide.link}
                className="inline-block px-8 py-3 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors shadow-lg"
              >
                {slide.cta}
              </Link>
            </div>
          </div>
        </div>

        {/* Nav arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === currentSlide ? 'bg-pink-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="border-2 border-dashed border-gray-200 rounded-3xl p-8 lg:p-12">
            <h2 className="text-green-600 text-xl lg:text-2xl font-medium mb-2">
              We are proud to be a global leader
            </h2>
            <h3 className="text-2xl lg:text-4xl font-bold text-pink-600 mb-6">
              in producing top-quality seed.
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              By constantly improving our seed scientifically and supplying excellent expert support to farmers,
              we want to ensure that we continuously provide the best product quality, consistency, diversity and nutritional value.
            </p>
            <Link
              to="/about"
              className="inline-block px-8 py-3 bg-pink-600 text-white rounded-full font-medium hover:bg-pink-700 transition-colors"
            >
              About Us
            </Link>
          </div>
        </div>
      </section>

      {/* New Developments */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-green-600 text-xl font-medium">New</p>
            <h2 className="text-4xl font-bold text-pink-600">Developments</h2>
          </div>

          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {newDevelopments.map((dev, idx) => (
                <div key={idx} className="flex-shrink-0 w-56 text-center group cursor-pointer">
                  <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                    <img src={dev.image} alt={dev.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-green-600 font-semibold">{dev.name}</h3>
                  <p className="text-pink-600 text-sm">{dev.variety}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-pink-600 text-lg font-medium">Latest</p>
              <h2 className="text-4xl font-bold text-green-600 mb-4">News</h2>
              <p className="text-gray-600 text-sm mb-6">
                Stay informed with the latest news, upcoming events, and tutorials from Sakata.
                Explore new varieties tailored to your growing conditions.
              </p>
              <Link
                to="/news"
                className="inline-block px-6 py-2.5 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition-colors"
              >
                All News
              </Link>
            </div>
            {news.map((article) => (
              <div key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border">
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
                    className="text-green-600 text-sm font-medium hover:text-green-700 flex items-center gap-1"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-8">
            <span className="text-2xl lg:text-3xl text-gray-700 italic font-light">in every season</span>
            <span className="w-3 h-3 bg-green-600 rounded-full" />
            <span className="text-2xl lg:text-3xl text-gray-700 italic font-light">at every step</span>
            <span className="w-3 h-3 bg-pink-600 rounded-full" />
            <span className="text-2xl lg:text-3xl text-gray-700 italic font-light">in every field</span>
            <span className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold italic">
              with<br/>you
            </span>
          </div>
        </div>
        {/* Decorative dots */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 rounded-full ${i % 2 === 0 ? 'bg-green-300' : 'bg-pink-300'}`}
              style={{
                left: `${(i * 5) % 100}%`,
                top: `${(i * 7 + 20) % 80}%`,
                opacity: 0.4,
              }}
            />
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {partners.map((partner) => (
              <div key={partner} className="text-gray-400 text-sm font-medium tracking-wide hover:text-gray-600 transition-colors">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
