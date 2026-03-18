import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin, Clock, Users, Leaf, Award } from 'lucide-react';

const openPositions = [
  { id: 1, title: 'Sales Representative - Limpopo', location: 'Limpopo, South Africa', type: 'Full-time', department: 'Sales' },
  { id: 2, title: 'Research Technician - Breeding', location: 'Lanseria, Gauteng', type: 'Full-time', department: 'R&D' },
  { id: 3, title: 'Quality Control Analyst', location: 'Lanseria, Gauteng', type: 'Full-time', department: 'Quality' },
  { id: 4, title: 'Marketing Coordinator', location: 'Lanseria, Gauteng', type: 'Full-time', department: 'Marketing' },
  { id: 5, title: 'Field Technician - Western Cape', location: 'Somerset West, Western Cape', type: 'Full-time', department: 'Technical' },
  { id: 6, title: 'Supply Chain Administrator', location: 'Lanseria, Gauteng', type: 'Full-time', department: 'Operations' },
];

const benefits = [
  { icon: Users, title: 'Collaborative Team', description: 'Work alongside passionate professionals in agriculture and seed technology.' },
  { icon: Leaf, title: 'Meaningful Impact', description: 'Contribute to food security and sustainable agriculture across Africa.' },
  { icon: Award, title: 'Growth Opportunities', description: 'Access global training programs and career development within the Sakata group.' },
];

const Careers: React.FC = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-600 to-green-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Careers</h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Join our team and help shape the future of agriculture in Southern Africa
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Join Sakata?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              At Sakata Seed Southern Africa, we're committed to innovation, quality, and making a difference
              in the lives of farmers and communities across the region.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="text-center p-8 bg-white rounded-2xl shadow-sm border hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-gray-600">Explore current career opportunities at Sakata Seed Southern Africa</p>
          </div>
          <div className="space-y-4 max-w-4xl mx-auto">
            {openPositions.map((position) => (
              <div
                key={position.id}
                className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-lg transition-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{position.title}</h3>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <span className="flex items-center gap-1 text-gray-600 text-sm">
                      <MapPin className="w-4 h-4" /> {position.location}
                    </span>
                    <span className="flex items-center gap-1 text-gray-600 text-sm">
                      <Clock className="w-4 h-4" /> {position.type}
                    </span>
                    <span className="flex items-center gap-1 text-gray-600 text-sm">
                      <Briefcase className="w-4 h-4" /> {position.department}
                    </span>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="px-6 py-2 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition-colors text-center whitespace-nowrap"
                >
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Don't See the Right Fit?</h2>
          <p className="text-gray-600 mb-6">
            We're always looking for talented individuals. Send us your CV and we'll keep you in mind for future opportunities.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 bg-pink-600 text-white rounded-full font-medium hover:bg-pink-700 transition-colors"
          >
            Send Your CV
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Careers;
