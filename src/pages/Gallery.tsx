import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { key: 'all', label: 'All Images' },
    { key: 'residential', label: 'Residential' },
    { key: 'commercial', label: 'Commercial' },
    { key: 'farmhouse', label: 'Farmhouse' },
    { key: 'amenities', label: 'Amenities' },
    { key: 'construction', label: 'Construction' }
  ];

  const galleryImages = [
    {
      id: 1,
      src: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "residential",
      title: "Green Valley Residences",
      location: "Marunji, Pune",
      date: "March 2023"
    },
    {
      id: 2,
      src: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "commercial",
      title: "Commercial Hub Development",
      location: "Highway Touch, Marunji",
      date: "Ongoing"
    },
    {
      id: 3,
      src: "https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "farmhouse",
      title: "Farmhouse Paradise",
      location: "Green Valley, Marunji",
      date: "August 2023"
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "residential",
      title: "Urban Heights Project",
      location: "Hinjewadi Road, Pune",
      date: "Under Construction"
    },
    {
      id: 5,
      src: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "commercial",
      title: "Tech Park Commercial",
      location: "Wakad, Pune",
      date: "Planning Phase"
    },
    {
      id: 6,
      src: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "farmhouse",
      title: "Riverside Retreat",
      location: "Mulshi, Pune",
      date: "October 2024"
    },
    {
      id: 7,
      src: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "amenities",
      title: "Community Garden",
      location: "Green Valley Residences",
      date: "Completed"
    },
    {
      id: 8,
      src: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "amenities",
      title: "Children's Play Area",
      location: "Urban Heights",
      date: "Under Development"
    },
    {
      id: 9,
      src: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "construction",
      title: "Foundation Work",
      location: "Commercial Hub",
      date: "Current Progress"
    },
    {
      id: 10,
      src: "https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "construction",
      title: "Infrastructure Development",
      location: "Riverside Retreat",
      date: "Phase 1"
    },
    {
      id: 11,
      src: "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "amenities",
      title: "Security Gate",
      location: "Green Valley Residences",
      date: "Completed"
    },
    {
      id: 12,
      src: "https://images.pexels.com/photos/3184635/pexels-photo-3184635.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "residential",
      title: "Sample Plot Layout",
      location: "Various Projects",
      date: "Reference"
    }
  ];

  const filteredImages = galleryImages.filter(image => 
    activeCategory === 'all' || image.category === activeCategory
  );

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 section-gradient" style={{
    backgroundImage:
      "linear-gradient(rgba(56, 189, 248, 0.85), rgba(2, 132, 199, 0.85)), url('https://i.pinimg.com/736x/9f/85/11/9f8511b1344fa711525eb3c74c3dca2c.jpg')",
  }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Project 
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                Gallery
              </span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Explore our portfolio through stunning visuals showcasing completed projects, ongoing developments, and the quality craftsmanship that defines Believe Properties.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeCategory === category.key
                    ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                    <p className="text-sm flex items-center mb-1">
                      <MapPin className="w-3 h-3 mr-1" />
                      {image.location}
                    </p>
                    <p className="text-sm flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {image.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            <img
              src={filteredImages[selectedImage].src}
              alt={filteredImages[selectedImage].title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            
            <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-4 text-white">
              <h3 className="font-bold text-xl mb-2">{filteredImages[selectedImage].title}</h3>
              <p className="flex items-center mb-1">
                <MapPin className="w-4 h-4 mr-2" />
                {filteredImages[selectedImage].location}
              </p>
              <p className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {filteredImages[selectedImage].date}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Visual Journey</h2>
            <p className="text-xl text-gray-600">Capturing moments of excellence across all our projects</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Project Photos", description: "High-quality documentation" },
              { number: "32+", label: "Projects Covered", description: "Comprehensive portfolio" },
              { number: "50+", label: "Construction Updates", description: "Progress tracking" },
              { number: "100+", label: "Amenity Shots", description: "Lifestyle features" }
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
            See Our Projects in Person
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Pictures tell a story, but experiencing our projects firsthand reveals the true quality and attention to detail we bring to every development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg font-semibold">
              Schedule Site Visit
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20 text-lg font-semibold">
              Request Project Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;