import Image from 'next/image';
import { Target, Users, Award, TrendingUp } from 'lucide-react';
import { LeaderboardAd, SidebarAd } from '@/components/AdUnit';

export const metadata = {
  title: 'About Us - FinTech Pro',
  description: 'Learn about our mission to help tech professionals make smart financial decisions.',
};

export default function AboutPage() {
  const team = [
    {
      name: 'John Doe',
      role: 'Founder & Financial Advisor',
      bio: '15+ years in finance, specialized in tech sector investments',
    },
    {
      name: 'Jane Smith',
      role: 'Senior Tech Analyst',
      bio: 'Former software engineer turned financial writer',
    },
    {
      name: 'Mike Johnson',
      role: 'Investment Strategist',
      bio: 'Expert in cryptocurrency and modern investment strategies',
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Top Ad */}
      <div className="container-custom pt-8">
        <LeaderboardAd />
      </div>

      {/* Hero Section */}
      <section className="container-custom py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">About FinTech Pro</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We're on a mission to empower tech professionals with the financial knowledge 
            and tools they need to build lasting wealth and achieve financial freedom.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              description: 'Provide actionable financial advice tailored for tech professionals',
            },
            {
              icon: Users,
              title: 'Our Community',
              description: '100K+ tech workers trust us for financial guidance',
            },
            {
              icon: Award,
              title: 'Our Expertise',
              description: 'Team of certified financial advisors and tech veterans',
            },
            {
              icon: TrendingUp,
              title: 'Our Impact',
              description: 'Helped readers save $50M+ through smart financial decisions',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-lg shadow-md p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Our Story */}
      <section className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-12">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="prose prose-lg max-w-none">
              <p>
                FinTech Pro was founded in 2020 by a group of tech professionals who struggled 
                to find financial advice that truly understood the unique challenges and 
                opportunities in the tech industry.
              </p>
              <p>
                From navigating stock options and RSUs to optimizing tax strategies for remote 
                work, we realized that tech workers needed specialized financial guidance. 
                Traditional financial advice often missed the mark.
              </p>
              <p>
                Today, we've grown into a trusted resource for over 100,000 tech professionals 
                across the US, UK, Canada, and Australia. Our team combines deep financial 
                expertise with real-world tech industry experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container-custom py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member) => (
            <div key={member.name} className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <p className="text-primary-600 font-semibold mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Why Tech Professionals Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-bold mb-2">100K+</div>
                <p className="text-primary-100">Monthly Readers</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <p className="text-primary-100">In-Depth Articles</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <p className="text-primary-100">Free Financial Tools</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container-custom py-16">
        <div className="bg-white rounded-lg shadow-md p-12 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
          <p className="text-gray-600 mb-6">
            We'd love to hear from you. Get in touch with our team.
          </p>
          <a href="/contact" className="btn-primary inline-block">
            Contact Us
          </a>
        </div>
      </section>

      {/* Bottom Ad */}
      <div className="container-custom pb-8">
        <LeaderboardAd />
      </div>
    </div>
  );
}

