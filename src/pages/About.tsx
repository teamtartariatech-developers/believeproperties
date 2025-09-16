import React from 'react';
import { Award, Users, Target, Heart, CheckCircle, TrendingUp, Shield } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Transparency",
      description: "We believe in complete transparency in all our dealings, ensuring our clients are well-informed at every step."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering quality that exceeds expectations."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Trust",
      description: "Building lasting relationships based on trust, integrity, and mutual respect with our clients."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation",
      description: "Embracing innovative approaches to create sustainable and modern living solutions."
    }
  ];

  const team = [
    {
      name: "Rajesh Sharma",
      position: "Founder & CEO",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "With over 15 years in real estate, Rajesh leads our vision of creating sustainable communities."
    },
    {
      name: "Priya Patel",
      position: "Head of Operations",
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Priya ensures seamless project execution and maintains our high standards of quality."
    },
    {
      name: "Amit Kumar",
      position: "Sales Director",
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Amit brings expertise in customer relations and strategic sales development."
    }
  ];

  const milestones = [
    { year: "2015", event: "Company Founded", description: "Started with a vision to transform real estate in Pune" },
    { year: "2017", event: "First Project Completed", description: "Successfully delivered our first residential project" },
    { year: "2019", event: "1000+ Happy Families", description: "Reached milestone of serving over 1000 families" },
    { year: "2021", event: "Sustainable Development", description: "Launched eco-friendly community projects" },
    { year: "2023", event: "Industry Recognition", description: "Awarded 'Best Real Estate Developer' in Pune" },
    { year: "2024", event: "Expansion", description: "Expanded operations across Maharashtra" }
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section
  className="relative py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage:
      "linear-gradient(rgba(56, 189, 248, 0.85), rgba(2, 132, 199, 0.85)), url('https://i.pinimg.com/736x/04/98/38/049838b75f1770b916da91f56058bc95.jpg')",
  }}
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center">
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
        About
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
          Believe Properties
        </span>
      </h1>
      <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
        Building dreams, creating communities, and transforming lives through
        exceptional real estate solutions in Pune and beyond.
      </p>
    </div>
  </div>
</section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2015, Believe Properties emerged from a simple yet powerful vision: to make quality real estate accessible to every family while building sustainable communities that stand the test of time.
                </p>
                <p>
                  What started as a small team with big dreams has grown into one of Pune's most trusted real estate developers. We've successfully completed over 18 projects, developed more than 2 million square feet of land, and helped over 2,000 families find their dream properties.
                </p>
                <p>
                  Our journey is marked by unwavering commitment to transparency, quality, and customer satisfaction. Every project we undertake reflects our core values and dedication to creating spaces where families can thrive and communities can flourish.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our Story"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center shadow-xl">
                <div className="text-center text-white">
                  <div className="text-2xl font-bold">9+</div>
                  <div className="text-sm">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-[#CDF5FD] rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional real estate solutions that exceed customer expectations while contributing to sustainable urban development. We are committed to transparency, quality, and creating lasting value for our clients and communities.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted and innovative real estate developer in Maharashtra, known for creating sustainable communities that enhance the quality of life for residents while preserving the environment for future generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do and shape our relationships with clients, partners, and communities.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Key milestones that have shaped our growth and success over the years.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-900 to-blue-700"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-[#F2F7A1] rounded-2xl p-6 shadow-lg">
                      <div className="text-2xl font-bold text-blue-900 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.event}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10 w-6 h-6 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate professionals behind our success, dedicated to making your real estate dreams come true.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card-highlight rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-900 font-semibold mb-4">{member.position}</p>
                  <p className="text-gray-600 leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose Believe Properties?</h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              We're not just building properties; we're building relationships and communities that last a lifetime.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 ">
            {[
              {
                icon: <TrendingUp className="w-8 h-8 " />,
                title: "Proven Track Record",
                description: "Over 18 successful projects and 2000+ satisfied customers speak for our reliability."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Complete Transparency",
                description: "No hidden costs, clear documentation, and honest communication throughout."
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: "Quality Assurance",
                description: "Rigorous quality checks and premium materials ensure lasting value."
              }
            ].map((item, index) => (
              <div key={index} className="bg-[#CDF5FD] rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center text-white mx-auto mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-black mb-4">{item.title}</h3>
                <p className="text-[#00A9FF] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;