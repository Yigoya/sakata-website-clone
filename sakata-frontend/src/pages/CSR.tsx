import React from 'react';
import { Heart, Users, Sprout, GraduationCap } from 'lucide-react';

const initiatives = [
  {
    icon: Heart,
    title: 'Mandela Day Initiatives',
    description: 'Every year, Sakata proudly partners with Universal Paper & Plastics (UPP) to honour Nelson Mandela Day by supporting meaningful community initiatives in Ga-Rankuwa and surrounding areas.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600',
  },
  {
    icon: Sprout,
    title: 'Community Gardens',
    description: 'Sakata supports community garden projects across South Africa, providing seeds and expert guidance to help communities grow their own nutritious vegetables.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600',
  },
  {
    icon: GraduationCap,
    title: 'Agricultural Education',
    description: 'We invest in agricultural education programs, partnering with schools and universities to train the next generation of farmers and agricultural scientists.',
    image: 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=600',
  },
  {
    icon: Users,
    title: 'Farmer Support Programs',
    description: 'Through our technical team, we provide free training and support to small-scale farmers, helping them improve yields and livelihoods.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600',
  },
];

const CSR: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Pink Wave Background */}
      <section className="relative bg-white py-16 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice">
            <path
              d="M 0,0 L 0,250 Q 200,200 400,180 T 800,150 L 1440,120 L 1440,0 Z"
              fill="url(#pinkGradient)"
              opacity="0.5"
            />
            <defs>
              <linearGradient id="pinkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fce7f3" />
                <stop offset="50%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#f9a8d4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold text-green-600 text-center mb-4">
            Corporate Social Responsibility
          </h1>
          <p className="text-pink-600 text-lg text-center max-w-2xl mx-auto">
            Making a positive impact in our communities and environment
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Commitment</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            At Sakata Seed Southern Africa, we believe that being a responsible corporate citizen goes beyond
            producing quality seeds. We are committed to making a positive difference in the communities we serve,
            protecting the environment, and contributing to sustainable agriculture across the region.
          </p>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Initiatives</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {initiatives.map((initiative, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm border hover:shadow-md transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={initiative.image} alt={initiative.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                      <initiative.icon className="w-5 h-5 text-pink-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{initiative.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{initiative.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '90+', label: 'Years in Agriculture' },
              { number: '200+', label: 'Seed Varieties' },
              { number: '27+', label: 'Crop Categories' },
              { number: '1000+', label: 'Community Members Supported' },
            ].map((stat, idx) => (
              <div key={idx}>
                <p className="text-4xl font-bold text-green-600">{stat.number}</p>
                <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CSR;
