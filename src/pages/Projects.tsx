import React, { useState } from 'react';
import { MapPin, Calendar, Users, CheckCircle, ArrowRight, Filter } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Green Valley Residences",
      location: "Marunji, Pune",
      type: "residential",
      status: "completed",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      plotSizes: "1200-2400 sq ft",
      totalPlots: 150,
      priceRange: "₹45-85 Lakhs",
      completionDate: "March 2023",
      amenities: ["24/7 Security", "Garden Area", "Children's Play Area", "Community Hall"],
      description: "A premium residential project offering spacious plots in a serene environment with modern amenities."
    },
    {
      id: 2,
      title: "Commercial Hub Marunji",
      location: "Highway Touch, Marunji",
      type: "commercial",
      status: "ongoing",
      image: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800",
      plotSizes: "2000-5000 sq ft",
      totalPlots: 80,
      priceRange: "₹85 Lakhs - 2.5 Crores",
      completionDate: "December 2024",
      amenities: ["Highway Access", "Commercial Zoning", "Parking Space", "Power Backup"],
      description: "Strategic commercial plots with excellent connectivity and high investment potential."
    },
    {
      id: 3,
      title: "Farmhouse Paradise",
      location: "Green Valley, Marunji",
      type: "farmhouse",
      status: "completed",
      image: "https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800",
      plotSizes: "5000-15000 sq ft",
      totalPlots: 45,
      priceRange: "₹1.2-4.5 Crores",
      completionDate: "August 2023",
      amenities: ["Organic Farming", "Water Bodies", "Tree Plantation", "Eco-friendly Design"],
      description: "Luxury farmhouse plots designed for sustainable living and organic farming enthusiasts."
    },
    {
      id: 4,
      title: "Urban Heights",
      location: "Hinjewadi Road, Pune",
      type: "residential",
      status: "ongoing",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      plotSizes: "1000-1800 sq ft",
      totalPlots: 200,
      priceRange: "₹35-65 Lakhs",
      completionDate: "June 2025",
      amenities: ["Metro Connectivity", "Shopping Complex", "School Nearby", "Hospital Access"],
      description: "Modern residential plots with excellent connectivity to IT hubs and urban amenities."
    },
    {
      id: 5,
      title: "Tech Park Commercial",
      location: "Wakad, Pune",
      type: "commercial",
      status: "planning",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      plotSizes: "3000-8000 sq ft",
      totalPlots: 60,
      priceRange: "₹1.5-5 Crores",
      completionDate: "March 2026",
      amenities: ["IT Zone", "Conference Facilities", "Food Court", "Ample Parking"],
      description: "Premium commercial development in the heart of Pune's IT corridor."
    },
    {
      id: 6,
      title: "Riverside Retreat",
      location: "Mulshi, Pune",
      type: "farmhouse",
      status: "ongoing",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
      plotSizes: "8000-25000 sq ft",
      totalPlots: 30,
      priceRange: "₹2.5-8 Crores",
      completionDate: "October 2024",
      amenities: ["River View", "Adventure Sports", "Organic Garden", "Wellness Center"],
      description: "Exclusive riverside farmhouse plots offering tranquility and luxury living."
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'residential', label: 'Residential' },
    { key: 'commercial', label: 'Commercial' },
    { key: 'farmhouse', label: 'Farmhouse' }
  ];

  const statusFilters = [
    { key: 'all', label: 'All Status' },
    { key: 'completed', label: 'Completed' },
    { key: 'ongoing', label: 'Ongoing' },
    { key: 'planning', label: 'Planning' }
  ];

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'all') return true;
    return project.type === activeFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'ongoing': return 'bg-blue-100 text-blue-800';
      case 'planning': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'ongoing': return <Calendar className="w-4 h-4" />;
      case 'planning': return <Filter className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section
  className="relative py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage:
      "linear-gradient(rgba(56, 189, 248, 0.85), rgba(2, 132, 199, 0.85)), url('https://i.pinimg.com/736x/97/dc/cf/97dccf968218cb711014c0962fb57071.jpg')",
  }}
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center">
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
        Our
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
          Projects
        </span>
      </h1>
      <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
        Discover our portfolio of exceptional real estate developments across Pune,
        each designed to create lasting value and memorable experiences.
      </p>
    </div>
  </div>
</section>


      {/* Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeFilter === filter.key
                    ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                      {getStatusIcon(project.status)}
                      <span className="ml-1 capitalize">{project.status}</span>
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-800 capitalize">
                      {project.type}
                    </span>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4 flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    {project.location}
                  </p>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-gray-500">Plot Sizes</p>
                      <p className="font-semibold text-gray-900">{project.plotSizes}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total Plots</p>
                      <p className="font-semibold text-gray-900">{project.totalPlots}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Price Range</p>
                      <p className="font-semibold text-blue-900">{project.priceRange}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Completion</p>
                      <p className="font-semibold text-gray-900">{project.completionDate}</p>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-sm text-gray-500 mb-2">Key Amenities</p>
                    <div className="flex flex-wrap gap-2">
                      {project.amenities.map((amenity, index) => (
                        <span key={index} className="bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="flex-1 bg-gradient-to-r from-blue-900 to-blue-700 text-white py-3 px-6 rounded-lg hover:from-blue-800 hover:to-blue-600 transition-all duration-300 font-semibold flex items-center justify-center">
                      View Details
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                    <button className="px-6 py-3 border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition-all duration-300 font-semibold">
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Project Statistics</h2>
            <p className="text-xl text-gray-600">Our track record speaks for itself</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "32+", label: "Total Projects", description: "Across different categories" },
              { number: "18+", label: "Completed", description: "Successfully delivered" },
              { number: "14+", label: "Ongoing", description: "Currently in development" },
              { number: "2M+", label: "Sq.ft Developed", description: "Land area developed" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-[#CDF5FD] rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-600">{stat.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Invest in Your Dream Project?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Explore our current projects and find the perfect investment opportunity that matches your vision and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg font-semibold">
              Schedule Site Visit
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20 text-lg font-semibold">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;