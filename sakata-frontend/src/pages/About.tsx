import React from 'react';
import { ExternalLink } from 'lucide-react';

const timelineEvents = [
  { year: '1931', title: 'The Beginning', items: ['Began as a family-run business spanning four generations.', 'One of the oldest vegetable seed companies in South Africa.', 'MayFord Seeds (Pty) Ltd originated from C. May & Co., founded in 1931.'] },
  { year: '1960s', title: 'A Partnership with Sakata', items: ['This partnership laid the foundation for MayFord\'s long-standing relationship with Sakata.', 'In the late 1960s, MayFord Seeds became the sole distributor of Sakata products in Southern Africa.'] },
  { year: '1973', title: 'Revolutionising Seed Packaging', items: ['This innovation helped to build the MayFord brand, making it synonymous with high-quality seeds.', 'MayFord introduced hermetically sealed hobby seed packets in 1973.'] },
  { year: '1980s', title: 'Expanding Distribution', items: ['Official recognition of MayFord\'s seed laboratory as a government-approved testing station.', 'In the mid-1980s, MayFord shifted its focus to exclusive distribution channels.'] },
  { year: '1999', title: 'Becoming Part of Sakata Seed Corporation', items: ['Sakata, established in 1913, is a global leader in vegetable and flower seed production.', 'In December 1999, the Sakata Seed Corporation of Yokohama, Japan, acquired MayFord Seeds.'] },
  { year: '2008', title: 'The Transformation', items: ['The MayFord brand continued as a trusted name for hobby and turf seeds.', 'On 1 April 2008, MayFord Seeds officially changed its name to Sakata Seed Southern Africa.'] },
];

const todaySections = [
  { title: 'Seed Production', content: 'South Africa\'s climatic conditions make it ideal for Sakata to produce top quality carrot, onion, bunching onion and beetroot seed for the global Sakata group. Within the past 15 years, Sakata Seed Southern Africa has grown into one of the largest vegetable seed producers in the region.' },
  { title: 'Quality Driven', content: 'In June 2024, Sakata\'s seed quality laboratory received ISTA accreditation, confirming that our laboratory meets international seed testing standards. Sakata Seed Southern Africa is certified according to the ISO 9001 Quality Management System.' },
  { title: 'Research & Development', content: 'The Sakata Vegenetics tomato breeding station was established in 2001 at our Lanseria station. Sakata\'s global R&D network, with research stations worldwide, enables efficient information exchange and accelerated breeding cycles.' },
  { title: 'Diverse Range & Expertise', content: 'Today, Sakata Seed Southern Africa specializes in over 27 crops, offering a total of more than 200 varieties. Our dedicated technical team provides expert advice to growers, seedling growers, processors, and distributors.' },
];

const About: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Pink Wave Background */}
      <section className="relative bg-white py-16 overflow-hidden">
        {/* Pink Curved Wave Background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice">
            <path
              d="M 0,0 L 0,350 Q 200,300 400,280 T 800,220 L 1440,180 L 1440,0 Z"
              fill="url(#pinkGradientAbout)"
              opacity="0.4"
            />
            <defs>
              <linearGradient id="pinkGradientAbout" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fce7f3" />
                <stop offset="50%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#f9a8d4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold text-green-600 text-center mb-4">
            About Us
          </h1>
          <p className="text-pink-600 text-lg text-center max-w-2xl mx-auto">
            Becoming Sakata Seed Southern Africa and who we are today
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="relative">
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-green-200 -translate-x-1/2" />
            {timelineEvents.map((event, idx) => (
              <div key={idx} className={`relative flex items-start gap-8 mb-16 ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                <div className="absolute left-8 lg:left-1/2 w-4 h-4 bg-green-600 rounded-full -translate-x-1/2 mt-2 z-10 ring-4 ring-white" />
                <div className={`ml-16 lg:ml-0 lg:w-1/2 ${idx % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'}`}>
                  <span className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold mb-3">
                    {event.year}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                  <ul className="space-y-2">
                    {event.items.map((item, iIdx) => (
                      <li key={iIdx} className="text-gray-600 text-sm">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Today */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-pink-600">
              Today: A Trusted Leader in the Seed Industry
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {todaySections.map((section, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-green-600 mb-4">{section.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover More */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Discover More About Sakata</h2>
          <p className="text-gray-600 mb-8">
            Learn about Sakata's global presence and rich history. Explore the Sakata Vegetables EMEA group
            and the origins and vision of Sakata Seed Corporation, rooted in Japan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.sakata.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors"
            >
              Sakata EMEA Group <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://www.sakata.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-pink-600 text-white rounded-full font-medium hover:bg-pink-700 transition-colors"
            >
              Sakata Seed Corporation <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
